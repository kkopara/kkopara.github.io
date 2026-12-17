(function(){const window={};
window.HQ_TEKS = [
  // ---------- Math (his teacher) ----------
  {id:'m4.2',  sub:'math', code:'4.2A–D', name:'Place value and rounding', when:[0,1], topic:'Place value'},
  {id:'m4.4a', sub:'math', code:'4.4A',   name:'Adding and subtracting big numbers', when:[1,2], topic:'Add and subtract'},
  {id:'m4.4f', sub:'math', code:'3.4F',   name:'Multiplication facts to 10×10', when:[0,9], g3:true},
  {id:'m4.4d', sub:'math', code:'4.4C–D', name:'Multiplying bigger numbers', when:[2,3], topic:'Multiply'},
  {id:'m4.4e', sub:'math', code:'4.4E–F', name:'Dividing', when:[3,3], topic:'Divide'},
  {id:'m4.4h', sub:'math', code:'4.4H',   name:'Multiply and divide word problems', when:[3,3], topic:'Divide'},
  {id:'m4.3',  sub:'math', code:'4.3A–G', name:'Fractions', when:[3,4], topic:'Fractions'},
  {id:'m4.2e', sub:'math', code:'4.2E–H', name:'Decimals', when:[5,5], topic:'Decimals'},
  {id:'m4.9',  sub:'math', code:'4.9',    name:'Reading data and graphs', when:[5,6], topic:'Data and dot plots'},
  {id:'m4.8',  sub:'math', code:'4.8',    name:'Measuring and converting units', when:[6,6], topic:'Measurement'},
  {id:'m4.5',  sub:'math', code:'4.5A–D', name:'Equations, area and perimeter', when:[6,7], topic:'Measurement'},
  {id:'m4.6',  sub:'math', code:'4.6–4.7', name:'Lines, angles and symmetry', when:[6,7], topic:'Lines and angles'},
  {id:'m4.10', sub:'math', code:'4.10',   name:'Money smarts', when:[8,9], topic:'Money smarts'},
  // ---------- Reading (his teacher) ----------
  {id:'r4.3',  sub:'read', code:'4.3B–C', name:'Word meaning: context clues and prefixes', when:[0,9]},
  {id:'r4.6',  sub:'read', code:'4.6F–G', name:'Inferences and proving them with the text', when:[0,9]},
  {id:'r4.9d', sub:'read', code:'4.9D',   name:'Nonfiction: central idea, cause and effect', when:[2,4]},
  {id:'r4.8',  sub:'read', code:'4.8',    name:'Stories: theme, plot and characters', when:[0,3]},
  {id:'r4.9a', sub:'read', code:'4.9A–C', name:'Poems, plays and myths', when:[4,6]},
  {id:'r4.10', sub:'read', code:'4.10',   name:"Author's purpose and craft", when:[5,8]},
  {id:'r4.11d',sub:'read', code:'4.11D',  name:'Grammar: verb tenses and irregular verbs', when:[3,4]},
  // ---------- Science (his teacher). Codes checked Dec 14, 2026 against the Grade 4 Science TEKS adopted 2021 (19 TAC §112.6):
  //   4.6 matter, 4.7 forces, 4.8 energy, 4.9 Sun-Earth-Moon, 4.10A water cycle, 4.10B weathering/erosion/deposition,
  //   4.10C weather vs climate, 4.11 natural resources, 4.12 food webs and fossils, 4.13 plant structures and traits ----------
  {id:'s4.6',  sub:'sci', code:'4.6A–C',  name:'Matter and mixtures', when:[0,1]},
  {id:'s4.7',  sub:'sci', code:'4.7',     name:'Forces: gravity, friction, magnets', when:[1,2]},
  {id:'s4.8',  sub:'sci', code:'4.8A–C',  name:'Energy: motion, waves, sound, heat, circuits', when:[2,3]},
  {id:'s4.10', sub:'sci', code:'4.10B', name:'Earth changes: weathering, erosion, deposits', when:[3,4]},
  {id:'s4.9',  sub:'sci', code:'4.9A–B',  name:'Sun, Earth and Moon patterns', when:[5,6]},
  {id:'s4.10c',sub:'sci', code:'4.10A, 4.10C',   name:'Weather and climate', when:[6,6]},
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

window.HQ_SHELVES = [
  {lv:1, name:'Explorer shelf', blurb:'True stories to start with. Clear both to open the Ranger shelf.'},
  {lv:2, name:'Ranger shelf',   blurb:'Longer stories, tougher words. Clear both to open the Expert shelf.'},
  {lv:3, name:'Expert shelf',   blurb:'Middle-school level. Real scientists, real evidence, real choices.'}
];
window.HQ_LIBRARY = [
  {id:'bMeteor',  sub:'read', teks:'r4.9d', kind:'read', shelf:1, pay:25, clearPay:40, passage:'meteor',  name:'The Rock That Came Through the Roof', blurb:'Spring, Texas · 2026 · the Fall to Earth meteorite'},
  {id:'bTsunami', sub:'read', teks:'r4.6',  kind:'read', shelf:1, pay:25, clearPay:40, passage:'tsunami', name:'The Girl Who Read the Sea', blurb:'Thailand · 2004 · a tsunami warning from a 10-year-old'},
  {id:'bTri',     sub:'read', teks:'r4.9d', kind:'read', shelf:2, pay:30, clearPay:60, passage:'tristate', name:'No Warning: The Tri-State Tornado', blurb:'Missouri, Illinois, Indiana · 1925'},
  {id:'bHarvey',  sub:'read', teks:'r4.9d', kind:'read', shelf:2, pay:30, clearPay:60, passage:'harvey',  name:'The Storm That Would Not Leave', blurb:'Houston · 2017 · Hurricane Harvey'},
  {id:'bHelens',  sub:'read', teks:'r4.10', kind:'read', shelf:3, pay:35, clearPay:80, passage:'helens',  name:'The Mountain That Fell Sideways', blurb:'Washington State · 1980 · Mount St. Helens'},
  {id:'bChicago', sub:'read', teks:'r4.10', kind:'read', shelf:3, pay:35, clearPay:80, passage:'chicago', name:'Chicago Burning', blurb:'Illinois · 1871 · a fire, a drought and a famous myth'}
];
window.HQ_LIBRARY_PASSAGES = {
  meteor:{title:'The Rock That Came Through the Roof', genre:'True story · Explorer', lesson:'Space rocks almost never hit houses. Scientists can only learn from one if people report it fast, the way Spring did.', s:[
    'On a clear Saturday afternoon in March 2026, people all over Texas looked up and saw a blazing streak of light.',
    'It was a fireball: a space rock plunging into Earth\'s air at about 35,000 miles per hour.',
    'Rubbing against the air at that speed made the rock so hot that it glowed.',
    'High above the ground, the rock broke apart into pieces.',
    'In the town of Spring, north of Houston, Sherrie James was in her bathroom fixing her hair.',
    'Suddenly she heard a crash in her daughter\'s bedroom.',
    'Her grandson ran in and pointed up: "You\'ve got a hole in the ceiling!"',
    'A dark, fist-sized rock had torn through the roof, smashed into the floor, bounced up to the ceiling and landed next to the bed.',
    'Luckily, no one was hurt.',
    'Firefighters came to check, and they wondered at first if it was a piece of an airplane.',
    'Then they noticed how heavy the rock was for its size.',
    'Scientists at Rice University studied it and found that it was a meteorite, a space rock that survives the trip to the ground.',
    'They learned it was about 4.5 billion years old, as old as the solar system itself.',
    'It probably came from the asteroid belt, the ring of rocks between Mars and Jupiter.',
    'Ms. James decided the rock was too special to keep in a drawer.',
    '"This is something to be shared," she said.',
    'Today you can see it in Fall to Earth, a free exhibit at the Houston Museum of Natural Science.'],
   q:[
    {teks:'r4.9d',q:'What is the central idea of this passage?',c:['A meteorite crashed into a Texas home and became a museum treasure','Firefighters in Spring are good at fixing roofs','Most space rocks burn up before they land','Scientists at Rice University study airplanes'],a:0,proof:[8,12,17]},
    {teks:'r4.3',q:'In sentence 12, what is a meteorite?',c:['A space rock that reaches the ground','A streak of light in the sky','A ring of rocks near Jupiter','A kind of fire truck'],a:0,proof:[12]},
    {teks:'r4.6',q:'Why did the firefighters start to think the rock was not from an airplane?',c:['It was very heavy for its size','It was shaped like a wing','It was still glowing','It had writing on it'],a:0,proof:[11]},
    {teks:'r4.9d',q:'What made the rock glow as it fell?',c:['Rubbing against the air at high speed heated it up','Sunlight bounced off it','It was on fire before it left space','The fireball was a lightning bolt'],a:0,proof:[3]},
    {teks:'r4.6',q:'What does Ms. James\'s choice tell you about her?',c:['She wanted other people to learn from the rock','She was afraid of the rock','She wanted to sell it for money','She did not care about science'],a:0,proof:[15,16]}]},
  tsunami:{title:'The Girl Who Read the Sea', genre:'True story · Explorer', lesson:'If the sea pulls back fast or starts to bubble and roar, do not go look. Go to high ground right away and tell everyone.', s:[
    'Two weeks before her holiday, ten-year-old Tilly Smith sat in a geography class in England.',
    'Her teacher, Mr. Kearney, showed the class a video of a tsunami from 1946.',
    'He explained the warning signs: the sea can suddenly pull back, and the water can froth and bubble before the giant waves arrive.',
    'Tilly did not know how soon she would need that lesson.',
    'On December 26, 2004, she was walking on Mai Khao Beach in Thailand with her family.',
    'Far away, under the Indian Ocean, a huge earthquake had just shaken the sea floor.',
    'Tilly noticed that the water looked strange.',
    'It was pulling away from the shore and fizzing with froth, like the top of a fizzy drink.',
    'Other tourists stared at it, curious, and some walked closer.',
    'Tilly\'s heart pounded, because she recognized what she was seeing.',
    '"Mummy, we must get off the beach now," she begged. "I think there is going to be a tsunami."',
    'At first her mother did not understand, but Tilly would not stop warning them.',
    'Her father told a hotel security guard, and the beach was cleared.',
    'About 100 people rushed up to a higher floor of a nearby hotel.',
    'Minutes later, the tsunami crashed over the beach where they had been standing.',
    'Everyone from that beach survived.',
    'A geography lesson had turned a ten-year-old into a lifesaver.'],
   q:[
    {teks:'r4.6',q:'Why did Tilly know something was wrong when the other tourists did not?',c:['She had learned the warning signs in class','She saw the earthquake happen','A guard told her first','She had lived in Thailand for years'],a:0,proof:[3,10]},
    {teks:'r4.3',q:'In sentence 8, what does froth mean?',c:['Lots of small bubbles','Cold, still water','A big wave','Wet sand'],a:0,proof:[8]},
    {teks:'r4.9d',q:'What caused the tsunami?',c:['A huge earthquake under the ocean','A strong wind on the beach','Heavy rain in England','A ship crashing nearby'],a:0,proof:[6]},
    {teks:'r4.6',q:'Which word best describes Tilly in sentences 11 and 12?',c:['Determined','Bored','Confused','Shy'],a:0,proof:[12]},
    {teks:'r4.10',q:'Why does the author tell about Mr. Kearney\'s class at the start?',c:['To show where Tilly learned what saved everyone','To explain how to become a teacher','To describe the weather in England','To show that Tilly did not like school'],a:0,proof:[17]}]},
  tristate:{title:'No Warning: The Tri-State Tornado', genre:'True story · Ranger', lesson:'Today we have tornado watches, warnings, radar and sirens. When a warning comes, take it seriously: get to the lowest, most interior room.', s:[
    'March 18, 1925, began as an ordinary school day across the farm towns of Missouri, Illinois and Indiana.',
    'The weather forecast mentioned only "rains and strong shifting winds."',
    'In those days, there were no tornado watches, no tornado warnings and no weather radar.',
    'The U.S. Weather Bureau even had a policy against using the word "tornado" in forecasts, because officials worried it would cause panic.',
    'That afternoon, a gigantic tornado touched down in southeastern Missouri.',
    'It did not behave like most tornadoes, which spin for a few minutes and then fade away.',
    'Instead, it raced northeast at 60 to 70 miles per hour, faster than a car on a country road.',
    'Many witnesses said it did not even look like a funnel.',
    'It looked like a low, rolling, boiling cloud of fog and dust that filled the whole horizon.',
    'Because people did not recognize it, many did not take shelter until it was on top of them.',
    'The tornado crossed the Mississippi River into southern Illinois and tore through one town after another.',
    'Schools, homes and mines were smashed in minutes.',
    'Then it crossed the Wabash River into Indiana before it finally weakened.',
    'Scientists who later studied the records believe it stayed on the ground for at least 151 miles, and perhaps much farther.',
    'By the end of the day, at least 695 people had died.',
    'It is still the deadliest tornado in United States history.',
    'Survivors and scientists asked a hard question: how could so many people have been caught by surprise?',
    'Over the following decades, the country slowly changed how it handled storms.',
    'By the 1950s, forecasters were finally allowed to issue tornado forecasts and warnings to the public.',
    'Today, radar can spot a spinning storm before a tornado forms, and warnings can reach a phone in seconds.'],
   q:[
    {teks:'r4.9d',q:'Which sentence best explains why so many people were caught by surprise?',c:['There were no tornado warnings, and the storm did not look like a funnel','The tornado happened at night while everyone slept','People ignored the sirens','The tornado was very small'],a:0,proof:[3,8,10]},
    {teks:'r4.3',q:'In sentence 4, what does the word policy mean?',c:['A rule that a group follows','A weather map','A kind of storm','A news report'],a:0,proof:[4]},
    {teks:'r4.6',q:'Why did the Weather Bureau avoid the word "tornado"?',c:['Officials worried it would cause panic','They did not know tornadoes existed','The word had not been invented','Tornadoes never hit Missouri'],a:0,proof:[4]},
    {teks:'r4.9d',q:'How was this tornado different from most tornadoes?',c:['It stayed on the ground for a very long distance and moved very fast','It was the smallest tornado ever seen','It only touched water','It lasted only a few seconds'],a:0,proof:[6,7,14]},
    {teks:'r4.9d',q:'How is the end of this passage organized?',c:['Problem and solution: the disaster led to warnings and radar','A list of every town in Indiana','A comparison of two rivers','A story told by the tornado'],a:0,proof:[17,19,20]},
    {teks:'r4.10',q:'Why does the author compare the tornado\'s speed to "a car on a country road"?',c:['To help readers feel how fast it moved','To show that people drove away safely','To explain how cars were built in 1925','To show the tornado followed the road'],a:0,proof:[7]}]},
  harvey:{title:'The Storm That Would Not Leave', genre:'True story · Ranger', lesson:'Turn around, don\'t drown: just 12 inches of moving water can float a car. Never drive or walk into floodwater.', s:[
    'Most hurricanes are like a fast-moving freight train: they roar ashore, cause damage and then keep moving.',
    'Hurricane Harvey was different.',
    'On the night of August 25, 2017, Harvey slammed into the Texas coast near Rockport as a Category 4 hurricane, with winds above 130 miles per hour.',
    'Then, instead of racing inland, the storm nearly stopped.',
    'The winds that usually steer a hurricane had become weak, so Harvey drifted slowly over South and Southeast Texas for days.',
    'Like a giant sponge being squeezed again and again, it poured rain on the same places, hour after hour.',
    'In some parts of the Houston area, more than 40 inches of rain fell in less than two days.',
    'That is more rain than some cities get in an entire year.',
    'Near the town of Nederland, the total reached 60.58 inches, the most rain ever measured from a hurricane or tropical storm in United States history.',
    'Bayous and rivers overflowed their banks.',
    'Highways became rivers, and water rose into tens of thousands of homes.',
    'Emergency crews could not reach everyone who needed help.',
    'So ordinary people stepped up.',
    'Neighbors with fishing boats, kayaks and tall trucks drove into flooded streets to pull families from their roofs and porches.',
    'Volunteers from Louisiana brought their own boats and became known as the "Cajun Navy."',
    'Shelters opened in churches, schools and the convention center downtown.',
    'When the water finally drained away, Houston faced months of cleanup.',
    'Scientists studied Harvey closely to learn why it stalled and how cities can prepare for rain that heavy.'],
   q:[
    {teks:'r4.9d',q:'What was the main reason Harvey caused so much flooding?',c:['It stalled and kept raining on the same places for days','Its winds were the fastest ever recorded','It hit during a snowstorm','It struck many states at once'],a:0,proof:[4,5,6]},
    {teks:'r4.3',q:'In sentence 4, what does stopped tell you about how Harvey moved?',c:['It barely moved','It sped up','It turned into a tornado','It went back out to sea'],a:0,proof:[4,5]},
    {teks:'r4.10',q:'Why does the author compare Harvey to "a giant sponge being squeezed again and again"?',c:['To show that it kept dumping rain on the same area','To show that the storm was soft','To explain how sponges are made','To describe the color of the clouds'],a:0,proof:[6]},
    {teks:'r4.9d',q:'What fact shows how unusual Harvey\'s rain was?',c:['60.58 inches near Nederland was the most ever from a U.S. hurricane','Shelters opened in churches','Bayous are found in Houston','Hurricanes come from the ocean'],a:0,proof:[9]},
    {teks:'r4.6',q:'What can you infer about the people in the "Cajun Navy"?',c:['They chose to help strangers, even though it was dangerous','They were paid by the city to drive boats','They lived in the convention center','They were scientists studying the storm'],a:0,proof:[14,15]},
    {teks:'r4.9d',q:'Which sentence shows the effect of the flooding on Houston?',c:['When the water finally drained away, Houston faced months of cleanup','Hurricane Harvey was different','Most hurricanes are like a freight train','Scientists studied Harvey closely'],a:0,proof:[17]}]},
  helens:{title:'The Mountain That Fell Sideways', genre:'True story · Expert', lesson:'Scientists closed the area around the volcano, and that decision saved thousands of lives. When experts say "evacuate," the smart move is to listen.', s:[
    'In the spring of 1980, Mount St. Helens in Washington State woke up after more than a hundred years of quiet.',
    'Small earthquakes rattled the mountain every day, and puffs of steam and ash burst from its top.',
    'Geologists from the U.S. Geological Survey rushed to study it.',
    'They discovered something alarming: the north side of the mountain was bulging outward by about five feet a day.',
    'Molten rock, called magma, was pushing up inside the volcano like air filling a balloon.',
    'The scientists warned that the mountain was dangerous, and officials closed the area around it.',
    'Some people were angry about the closures, because they wanted to visit their cabins or keep working in the forests.',
    'One of the scientists keeping watch was a young volcanologist named David Johnston.',
    'On the morning of May 18, he was at an observation post about six miles north of the summit.',
    'At 8:32 a.m., a magnitude 5.1 earthquake shook the mountain.',
    'Within seconds, the bulging north side broke loose and slid away in the largest landslide ever recorded.',
    'Removing that rock was like pulling the cork from a shaken bottle of soda.',
    'The pressure inside was released all at once, and the volcano exploded sideways instead of straight up.',
    'A blast of hot gas and rock raced across the land, flattening forests over about 230 square miles.',
    'Johnston radioed one last message, "Vancouver! Vancouver! This is it!" before the blast reached him.',
    'Within about 15 minutes, a column of ash rose more than 15 miles into the sky.',
    'Ash fell like gray snow on towns hundreds of miles away.',
    'When the eruption ended, the mountain was about 1,300 feet shorter, and a huge crater opened to the north.',
    'Fifty-seven people died, including Johnston.',
    'The toll could have been far worse.',
    'Because scientists had studied the warning signs and officials had closed the area, thousands of people were not there that Sunday morning.',
    'Today, volcano scientists around the world use what was learned at Mount St. Helens to warn people living near other volcanoes.'],
   q:[
    {teks:'r4.10',q:'What is the author\'s main purpose for writing this passage?',c:['To explain how the eruption happened and how science saved lives','To convince readers to visit Washington State','To tell a made-up adventure story','To teach readers how to climb mountains'],a:0,proof:[21,22]},
    {teks:'r4.3',q:'In sentence 4, what does bulging mean?',c:['Swelling outward','Shrinking inward','Shaking quickly','Turning gray'],a:0,proof:[4,5]},
    {teks:'r4.9d',q:'What directly caused the volcano to explode sideways?',c:['The north side slid away and released the pressure at once','Rain cooled the top of the mountain','People were visiting their cabins','Ash fell on towns far away'],a:0,proof:[11,13]},
    {teks:'r4.10',q:'Why does the author compare the landslide to "pulling the cork from a shaken bottle of soda"?',c:['To help readers picture pressure escaping all at once','To show that volcanoes contain soda','To show that the mountain was made of glass','To describe the sound of the earthquake'],a:0,proof:[12]},
    {teks:'r4.6',q:'Why does the author say "the toll could have been far worse"?',c:['Closing the area kept thousands of people away','The blast was very small','Nobody lived in Washington State','The ash fell only on the mountain'],a:0,proof:[21]},
    {teks:'r4.6',q:'What can you infer about David Johnston from sentence 15?',c:['He kept doing his job of reporting until the very end','He did not know anything about volcanoes','He was on vacation','He caused the eruption'],a:0,proof:[15]}]},
  chicago:{title:'Chicago Burning', genre:'True story · Expert', lesson:'Fires spread fastest when things are dry and the wind is strong. Know two ways out of every room, and have a meeting spot outside.', s:[
    'The summer of 1871 was one of the driest anyone in Chicago could remember.',
    'Barely any rain had fallen since early July, and the city was built almost entirely of wood.',
    'Wooden houses, wooden barns, wooden sidewalks and even some wooden streets stood packed close together.',
    'On the night of October 8, a fire started in a small barn behind the O\'Leary family\'s home on DeKoven Street.',
    'A strong, hot wind was blowing from the southwest.',
    'The wind pushed the flames from building to building and carried burning bits of wood high into the air.',
    'Wherever those flaming pieces landed, new fires began.',
    'The firefighters were already exhausted from battling a large fire the night before, and their steam engines could not keep up.',
    'The fire jumped the Chicago River and roared into the heart of the city.',
    'People ran toward Lake Michigan carrying whatever they could hold, and some waded into the water to escape the heat.',
    'The fire burned for more than a day before rain helped put out the last flames on October 10.',
    'About 300 people had died, and about 100,000 people, roughly one out of every three in the city, had lost their homes.',
    'Soon, newspapers needed someone to blame.',
    'One reporter wrote that Mrs. O\'Leary\'s cow had kicked over a lantern in the barn.',
    'The story spread across the country and became a famous legend.',
    'Years later, that reporter admitted that he had made the cow story up.',
    'Historians still do not know exactly how the fire began.',
    'In 1997, the Chicago City Council officially cleared Mrs. O\'Leary and her cow.',
    'Chicago rebuilt quickly, this time with new rules that required brick, stone and iron in the city center.',
    'The disaster taught the city that weather, building materials and wind can turn a small fire into a catastrophe.'],
   q:[
    {teks:'r4.9d',q:'Which two conditions helped the fire spread so fast?',c:['A dry summer and a strong wind','Heavy rain and cold weather','Brick buildings and wide streets','Snow and ice on the river'],a:0,proof:[1,5,6]},
    {teks:'r4.3',q:'In sentence 20, what does catastrophe mean?',c:['A huge disaster','A small mistake','A kind of fire truck','A newspaper story'],a:0,proof:[20]},
    {teks:'r4.6',q:'Why did the firefighters struggle to stop the fire?',c:['They were worn out from a fire the night before and their engines could not keep up','They did not know there was a fire','The river was frozen','They were busy chasing a cow'],a:0,proof:[8]},
    {teks:'r4.10',q:'Why does the author include the part about the reporter and the cow?',c:['To show that a famous story can be false and why evidence matters','To prove the cow started the fire','To describe what cows eat','To explain how lanterns work'],a:0,proof:[16,17]},
    {teks:'r4.9d',q:'What was one effect of the fire on how Chicago was rebuilt?',c:['New rules required brick, stone and iron in the city center','The city stopped using wood for anything','Everyone moved to Lake Michigan','The river was filled in'],a:0,proof:[19]},
    {teks:'r4.6',q:'Sentence 12 says one out of three people lost their homes. What does that detail help the reader understand?',c:['How enormous the fire\'s damage was','How many cows lived in Chicago','How fast the wind blew','How many reporters worked in the city'],a:0,proof:[12]}]}
};
window.HQ_BANKS = window.HQ_BANKS || {};
window.HQ_SPACE_BANK = [
  {teks:'s4.7',q:'What pulls a space rock down to Earth\'s surface?',c:['Gravity','Magnetism','Friction','Sound'],why:'Gravity pulls everything toward Earth, including rocks from space.'},
  {teks:'s4.8',q:'A space rock rubs against the air as it falls. Its energy of motion changes into...',c:['heat and light','sound only','electricity','nothing'],why:'Rubbing against air changes motion energy into thermal energy and light. That is why a fireball glows.'},
  {q:'Most meteorites have some iron metal inside. Which tool helps a meteorite hunter test a rock?',c:['A magnet','A thermometer','A flashlight','A ruler only'],why:'Magnetism is a physical property. Most meteorites pull on a magnet because of the iron in them.'},
  {q:'The firefighters in Spring noticed the rock felt very heavy for its size. Which property is that?',c:['Relative density','Color','Temperature','Shape'],why:'Something heavy for its size has high relative density. Iron and rock packed tight make meteorites dense.'},
  {teks:'s4.8',q:'A thin black crust covers a fresh meteorite. What made it?',c:['The outside melted from the heat of falling through the air, then cooled','Someone painted it','It got dirty in the yard','Rain stained it'],why:'Scientists call it a fusion crust: the outer layer melts on the way down and hardens into a dark shell.'},
  {teks:'space',q:'A "shooting star" is really...',c:['a space rock burning up in Earth\'s air','a star falling from the sky','a plane with its lights on','the Moon reflecting sunlight'],why:'Shooting stars are meteors: bits of space rock glowing as they burn up. Real stars are far, far away.'},
  {teks:'s4.8',q:'Why do most space rocks never reach the ground?',c:['They burn up from the heat of rushing through the air','Clouds catch them','The Moon blocks them','They bounce off the sky'],why:'Most are tiny, like sand grains, and the heat from friction with the air burns them away.'},
  {q:'You find a dark rock. A magnet sticks to it, and it feels heavy for its size. What is the best next step?',c:['Take it to scientists who can test it','Decide it is definitely a meteorite','Throw it away','Paint it to see what color it is'],why:'Good scientists gather more evidence. Many Earth rocks also have iron, so experts run more tests.'}
];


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
 {q:'What does the remainder mean in 25 ÷ 3 = 8 R1?',c:['1 is left over after 8 equal groups of 3','There is only 1 group','Each group has 1','The answer is 81'],why:'8 groups of 3 use 24, and 1 is left.'}],
'm4.4h':[
 {q:'A shelf holds 9 rows of 12 batteries. How many batteries?',c:['108','21','96','3'],why:'Rows of equal groups: 12 × 9 = 108.'},
 {q:'84 water bottles are packed 6 to a box. How many boxes?',c:['14','78','90','504'],why:'Split a total into groups of 6: 84 ÷ 6 = 14.'},
 {q:'33 chairs, 5 to a row. How many FULL rows?',c:['6','7','5','3'],why:'33 ÷ 5 = 6 R3. Only 6 rows are full.'}],
'm4.3':[
 {q:'3/4 = ?/8',c:['6','3','4','7'],why:'4 × 2 = 8, so 3 × 2 = 6.'},
 {q:'7/10 − 4/10 = ?',c:['3/10','4/10','11/10','3/20'],why:'Same denominator: subtract the tops, keep the bottom.'},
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

window.HQ_PREREQ = {
  skills: {
    'p3.2':  {code:'3.2A–D', name:'Place value to 100,000 and rounding to 10 and 100', gen:'pPlace3', sub:'math'},
    'p3.3':  {code:'3.3A–H', name:'Fractions as equal parts of a whole', gen:'pFrac3', sub:'math'},
    'p3.4a': {code:'3.4A',   name:'Adding and subtracting within 1,000', gen:'pAdd3', sub:'math'},
    'p3.4d': {code:'3.4D–E', name:'Equal groups and arrays', gen:'pGroups', sub:'math'},
    'p3.4j': {code:'3.4F, 3.4J', name:'Division facts', gen:'pDivFacts', sub:'math'},
    'p3.4k': {code:'3.4K',   name:'One-step multiply and divide problems', gen:'pWord3', sub:'math'},
    'p3.6c': {code:'3.6C, 3.7B', name:'Area by rows and columns, and perimeter', gen:'pArea3', sub:'math'},
    'p3.6a': {code:'3.6A',   name:'Sorting 2D and 3D shapes', gen:null, sub:'math'},
    'p3.7':  {code:'3.7C–E', name:'Measuring time, liquid volume and weight', gen:null, sub:'math'},
    'p3.8':  {code:'3.8A',   name:'Tables, dot plots, pictographs and bar graphs', gen:null, sub:'math'},
    'p3.9':  {code:'3.9A–F', name:'Earning, saving and spending choices', gen:null, sub:'math'}
  },
  own: {'m4.4f': 'pFacts'},
  map: {
    'm4.2':  {pre:['p3.2']},
    'm4.2e': {pre:['m4.2','p3.3']},
    'm4.4a': {pre:['p3.4a','m4.2']},
    'm4.4f': {pre:['p3.4d']},
    'm4.4d': {pre:['m4.4f','m4.2']},
    'm4.4e': {pre:['p3.4j','m4.4d']},
    'm4.4h': {pre:['p3.4k','m4.4d']},
    'm4.3':  {pre:['p3.3']},
    'm4.5':  {pre:['p3.6c','m4.4d']},
    'm4.6':  {pre:['p3.6a']},
    'm4.8':  {pre:['p3.7','m4.4d']},
    'm4.9':  {pre:['p3.8']},
    'm4.10': {pre:['p3.9','m4.4a']}
  }
};

window.HQ_ASSESS_WORDS = {
  theme: 'storm',
  coin: 'Storm Coins',
  parents: 'Mom or Dad',
  wingTitle: 'Check yourself',
  wingSub: 'A gear check before a unit, a benchmark of what you have cleared, and one big field mission. None of them lock anything.',
  ready: 'Gear check',
  readySub: 'A few quick questions on the skills this unit builds on. It tells you if your gear is ready or if a warm-up would help. You can start the unit either way.',
  readyYes: 'Gear ready. You are set!',
  readyNo: 'A quick warm-up will help',
  readyGo: 'Go to the missions',
  bench: 'Benchmark',
  benchSub: 'A mix of questions from every skill you have cleared in this wing. It is a test, chaser: no hints, no strikes, and nothing is lost if you miss.',
  task: 'Field mission',
  taskSub: 'One real problem in parts, like a real storm crew would solve. Take your time and use your scratch pad and tools.',
  prac: 'Practice',
  pracSub: 'First the skill underneath, then the skill itself. Hints and examples are open the whole time.',
  autoNote: 'Your HQ picked this to help with a skill that was tricky.',
  rateQ: 'How do you feel about this one?',
  got: "I've got it", almost: 'Almost', help: 'Need help',
  helpBtn: 'Help me solve this', exBtn: 'Show an example', withHelp: 'with help',
  pay: {ready: 10, bench: 4, prac: 4, task: 10},
  passPct: 80, lowPct: 60, maxAuto: 2,
  bank: {
    'm4.4d': [
      {q: 'A box holds 36 flares. How many flares are in 7 boxes?', num: 252, post: 'flares', why: '36 × 7 = 252. (30 × 7 = 210 and 6 × 7 = 42.)'},
      {q: 'Which one is the same as 24 × 5?', c: ['20 × 5 + 4 × 5', '20 × 5 + 4', '24 + 5', '2 × 5 + 4 × 5'], why: 'Break 24 into 20 and 4, and multiply each part by 5.'}
    ],
    'm4.4e': [
      {q: '96 batteries are packed 4 to a pack. How many packs is that?', num: 24, post: 'packs', why: '96 ÷ 4 = 24. (80 ÷ 4 = 20 and 16 ÷ 4 = 4.)'},
      {q: 'What is the remainder when 47 is divided by 6?', num: 5, why: '6 × 7 = 42, and 47 − 42 = 5 left over.'}
    ],
    'm4.4h': [
      {q: 'There were 84 sandbags after 7 trucks each brought the same number. How many sandbags did one truck bring?', num: 12, post: 'sandbags', why: '84 ÷ 7 = 12, because 7 × 12 = 84.'},
      {q: 'A van holds 7 kids. 30 kids need a ride. Which one shows why 5 trips are needed?', c: ['30 ÷ 7 = 4 R2, and the 2 left over still need a ride', '30 ÷ 7 = 5 exactly', '7 × 5 = 30', '30 − 7 = 23'], why: '4 full trips carry 28 kids. The last 2 kids need one more trip.'}
    ],
    'm4.2': [
      {q: 'What is 4,672 rounded to the nearest hundred?', num: 4700, why: '4,672 is between 4,600 and 4,700. Halfway is 4,650, and 4,672 is more than that.'},
      {q: 'Which number has a 7 in the ten thousands place?', c: ['472,315', '427,315', '742,315', '234,715'], why: 'From the right: ones, tens, hundreds, thousands, ten thousands. In 472,315 the 7 is fifth from the right.'}
    ],
    'm4.4a': [
      {q: 'A town had 5,230 people. Then 1,480 moved away. How many people are left?', num: 3750, post: 'people', why: '5,230 − 1,480 = 3,750.'}
    ],
    'm4.3': [
      {q: 'Which fraction is equal to 1/2?', c: ['4/8', '2/8', '1/4', '3/5'], why: '4 is half of 8, so 4/8 is the same amount as 1/2.'},
      {q: 'A gauge had 2/6 inch of rain. Then 3/6 inch more fell. How many sixths of an inch is that in all?', num: 5, post: 'sixths', why: 'Same-size pieces: 2 sixths + 3 sixths = 5 sixths.'}
    ],
    'm4.5': [
      {q: 'A rectangle is 8 feet long and 6 feet wide. What is the distance all the way around it, in feet?', num: 28, post: 'feet', why: '8 + 6 + 8 + 6 = 28 feet.'},
      {q: 'A floor has an area of 54 square feet. It is 9 feet long. How many feet wide is it?', num: 6, post: 'feet', why: 'Area ÷ length = width: 54 ÷ 9 = 6.'}
    ],
    'm4.4f': [
      {q: 'What number times 8 makes 56?', num: 7, why: '7 × 8 = 56.'}
    ]
  }
};
window.HQ_TOOLS_SET = {
  theme: 'storm',
  tools: ['line', 'blocks', 'bars', 'graph'],
  neg: false, quad: 1,
  title: 'Math tools',
  sub: 'Tools you can touch. Build the number, see it, then answer.'
};
window.HQ_TASKS = [
  {id: 'tSupply', sub: 'math', teks: ['m4.4h', 'm4.4d', 'm4.4e', 'm4.5'], name: 'Supply Run',
   scene: 'A storm watch is posted for Friday. Your crew has to stock 6 shelters before the rain starts. Here is what you know:',
   facts: ['Each shelter needs 24 water bottles and 8 blankets.', 'Water comes in cases of 8 bottles.', 'The crew has 50 blankets in the garage.', 'The truck can carry 5 cases of water on each trip.', 'Each shelter floor is 9 feet long and 12 feet wide.'],
   parts: [
     {teks: 'm4.4d', q: 'How many water bottles do the 6 shelters need in all?', c: ['144 bottles', '30 bottles', '124 bottles', '148 bottles'], why: '24 × 6 = 144. (20 × 6 = 120 and 4 × 6 = 24.)'},
     {teks: 'm4.4e', q: 'Water comes in cases of 8 bottles. How many cases hold 144 bottles?', c: ['18 cases', '16 cases', '19 cases', '136 cases'], why: '144 ÷ 8 = 18, because 8 × 10 = 80 and 8 × 8 = 64, and 80 + 64 = 144.'},
     {teks: 'm4.4h', q: 'The crew has 50 blankets. Each of the 6 shelters gets 8. How many blankets are left over? Type the number.', num: 2, post: 'blankets', why: '6 × 8 = 48 blankets are used, and 50 − 48 = 2 are left.'},
     {teks: 'm4.4h', q: 'The truck carries 5 cases on each trip. How many trips does it take to move all 18 cases?', c: ['4 trips', '3 trips', '5 trips', '13 trips'], why: '18 ÷ 5 = 3 with 3 left over. Those last 3 cases still need a trip, so it takes 4.'},
     {teks: 'm4.5', q: 'A tarp covers one whole shelter floor: 9 feet by 12 feet. How many square feet is one tarp?', c: ['108 square feet', '42 square feet', '21 square feet', '96 square feet'], why: 'Area = length × width: 9 × 12 = 108 square feet. (42 would be the distance around.)'}
   ],
   reflect: {q: 'Which part made you think the hardest?', c: ['Multiplying the bottles', 'Dividing into cases', 'The leftover blankets', 'The extra truck trip', 'The tarp area'], write: 'How did you check one of your answers? (You can skip this.)'}},
  {id: 'tRadar', sub: 'math', teks: ['m4.4d', 'm4.4a', 'm4.4h', 'm4.4e', 'm4.2'], name: 'Radar Road Trip',
   scene: 'The radar shows a big storm far to the west. Your team is driving out to study it. Here is what you know:',
   facts: ['The chase truck drives 58 miles each hour. The drive takes 4 hours.', 'The gas tank holds 26 gallons. This morning it had 9 gallons in it.', 'Gas costs $3 a gallon.', 'There are 4 chasers. Each one packs 3 snack bars for every hour of driving.', 'Snack bars come in boxes of 6.'],
   parts: [
     {teks: 'm4.4d', q: 'The truck drives 58 miles each hour for 4 hours. How many miles is the drive? Type the number.', num: 232, post: 'miles', why: '58 × 4 = 232. (50 × 4 = 200 and 8 × 4 = 32.)'},
     {teks: 'm4.4a', q: 'The tank holds 26 gallons and has 9 gallons in it. How many more gallons fill it up?', c: ['17 gallons', '35 gallons', '15 gallons', '27 gallons'], why: '26 − 9 = 17 gallons.'},
     {teks: 'm4.4h', q: 'Gas costs $3 a gallon. How many dollars do the 17 gallons cost?', num: 51, pre: '$', why: '17 × 3 = 51. (10 × 3 = 30 and 7 × 3 = 21.)'},
     {teks: 'm4.4h', q: 'Each of the 4 chasers packs 3 snack bars for every hour, and the drive is 4 hours. How many snack bars is that in all?', c: ['48 snack bars', '12 snack bars', '16 snack bars', '11 snack bars'], why: 'One chaser packs 3 × 4 = 12 bars. Four chasers pack 4 × 12 = 48.'},
     {teks: 'm4.4e', q: 'Snack bars come in boxes of 6. How many boxes hold 48 bars?', num: 8, post: 'boxes', why: '48 ÷ 6 = 8, because 6 × 8 = 48.'},
     {teks: 'm4.2', q: 'The drive was 232 miles. What is 232 rounded to the nearest hundred?', c: ['200 miles', '300 miles', '230 miles', '240 miles'], why: '232 is between 200 and 300. Halfway is 250, and 232 is less than that, so it rounds down to 200.'}
   ],
   reflect: {q: 'Which part made you think the hardest?', c: ['The miles for the drive', 'Filling the tank', 'The cost of the gas', 'Counting the snack bars', 'The boxes', 'Rounding'], write: 'How did you check one of your answers? (You can skip this.)'}},
  {id: 'tParty', sub: 'math', teks: ['m4.4h', 'm4.3', 'm4.5', 'm4.4d', 'm4.4e'], name: 'Thank-You Party',
   scene: 'The storm has passed. The shelter is throwing a thank-you party for its helpers, and you are in charge. Here is what you know:',
   facts: ['32 helpers are coming.', 'Each table seats 6 helpers.', 'Each pizza is cut into 8 equal slices.', 'The party room is 14 feet long and 9 feet wide.', 'Streamers go all the way around the room.'],
   parts: [
     {teks: 'm4.4h', q: '32 helpers are coming and each table seats 6. How many tables do you need so everyone has a seat? Type the number.', num: 6, post: 'tables', why: '32 ÷ 6 = 5 with 2 left over. Those 2 helpers still need a seat, so you need 6 tables.'},
     {teks: 'm4.3', q: 'One helper eats 3/8 of a pizza. Another eats 2/8 of the same pizza. What fraction of the pizza did they eat together?', c: ['5/8', '5/16', '1/8', '6/8'], why: 'The slices are the same size, so add the tops: 3/8 + 2/8 = 5/8.'},
     {teks: 'm4.5', q: 'Streamers go all the way around the room, which is 14 feet long and 9 feet wide. How many feet of streamers do you need?', num: 46, post: 'feet', why: 'Add all four sides: 14 + 9 + 14 + 9 = 46 feet.'},
     {teks: 'm4.5', q: 'A big mat covers the whole floor of the room: 14 feet by 9 feet. How many square feet is the mat?', c: ['126 square feet', '46 square feet', '23 square feet', '116 square feet'], why: 'Area = length × width: 14 × 9 = 126 square feet. (46 is the distance around.)'},
     {teks: 'm4.4d', q: 'You plan 3 slices for each of the 32 helpers. How many slices is that?', c: ['96 slices', '35 slices', '93 slices', '69 slices'], why: '32 × 3 = 96. (30 × 3 = 90 and 2 × 3 = 6.)'},
     {teks: 'm4.4e', q: 'Each pizza has 8 slices. How many pizzas make 96 slices?', num: 12, post: 'pizzas', why: '96 ÷ 8 = 12, because 8 × 10 = 80 and 8 × 2 = 16, and 80 + 16 = 96.'}
   ],
   reflect: {q: 'Which part made you think the hardest?', c: ['The number of tables', 'Adding the pizza fractions', 'The streamers', 'The floor mat', 'The slices', 'The pizzas'], write: 'How did you check one of your answers? (You can skip this.)'}}
];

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

(function(){
window.HQ_GUIDES={
'm4.2':{big:'Where a digit sits decides what it is worth: each place is 10 times the place to its right.',
  draw:['Draw a chart with 5 boxes and label them, right to left: ones, tens, hundreds, thousands, ten thousands.','Write 34,512 in it, one digit per box. Point at the 4 and say "4 thousands, so 4,000".','Under it, pull the number apart: 30,000 + 4,000 + 500 + 10 + 2.','For rounding, draw a number line from 4,000 to 5,000 with 4,500 marked in the middle. Put 4,720 on it.','Ask which end it is closer to. Past the middle means round up: 5,000.'],
  like:'Place value is like money: 4 one-dollar bills is $4, and 4 thousand-dollar bills is $4,000. Same digit 4, different worth.',
  miss:[['Says the 6 in 36,214 is worth 6.','Ask "6 what?" If he cannot name the place (thousands), go back to the chart.'],['Rounds 2,451 to 2,400 by looking at the wrong digit.','Have him underline the rounding place and circle the digit just to its right before he decides.']],
  ask:[['What is the 7 worth in 47,382, and how do you know?','He names the place (thousands) and says 7,000.'],['Why does 4,720 round up to 5,000?','"It is past the halfway mark, 4,500."'],['Which is bigger, 9,999 or 10,001? Why?','More digits means bigger, or he compares from the left.']],
  next:'Multiplying bigger numbers breaks numbers apart by place value, so this chart is the first step of every area model.'},
'm4.4f':{big:'Multiplying is adding equal groups fast, and a few tricks unlock the hard facts.',
  draw:['Draw 3 rows of 4 dots. Count them together: 12. Write 3 × 4 = 12.','Turn the page sideways: now it is 4 rows of 3. Same dots, so 4 × 3 = 12 too.','Draw 6 × 8 as doubles: 6 → 12 → 24 → 48 (× 2, × 4, × 8).','For a 9s fact, draw 10 groups and cross one out: 9 × 7 = 70 − 7 = 63.','Make a small "facts I own" list and add one new fact tonight.'],
  like:'Facts are like shortcuts on a trail: once he knows them, he stops walking the long way every time.',
  miss:[['Counts up on fingers for every fact, even 2 × 5.','Watch his hands. If he counts for easy facts, practice the flip and doubles tricks first.'],['Mixes up × and + (6 × 3 = 9).','Ask him to draw it as groups. Three groups of 6 dots shows it is not 9.']],
  ask:[['How can 9 × 6 help you find 9 × 7?','"Add one more 9."'],['Show me 4 × 8 with doubles.','8 → 16 → 32.'],['Is 7 × 4 the same as 4 × 7? How do you know?','He turns the array: same dots.']],
  next:'Every bigger multiplication and division problem is built from these facts, so faster facts free up his brain for the new steps.'},
'm4.4d':{big:'Break the numbers apart by place value, multiply the pieces, then add the pieces back together.',
  draw:['Draw a big rectangle. Write 34 across the top and 26 down the side.','Split the top into 30 and 4, and the side into 20 and 6. Now there are 4 boxes.','Fill each box: 30 × 20 = 600, 4 × 20 = 80, 30 × 6 = 180, 4 × 6 = 24.','Add the boxes: 600 + 80 + 180 + 24 = 884.','Estimate to check: 30 × 25 is about 750, so 884 is reasonable.'],
  like:'It is like paying for 34 bags of 26 marbles: count the big tens bags first, then the loose ones, then add them up.',
  miss:[['Multiplies only tens by tens and ones by ones (30 × 20 + 4 × 6) and skips the middle boxes.','Count the boxes in his area model: there must be 4 pieces for two 2-digit numbers.'],['Forgets the zero when multiplying by a tens number (34 × 20 = 68).','Ask for a quick estimate first. 34 × 20 must be near 700.']],
  ask:[['Why does a 2-digit times 2-digit problem have 4 boxes?','Each part of one number meets each part of the other.'],['What is 40 × 6, and how do you know?','4 × 6 = 24, then 24 tens = 240.'],['How can you tell if 23 × 14 = 92 is wrong?','His estimate (20 × 14 is about 280) is far from 92.']],
  next:'Division is multiplication run backwards, so these pieces come right back in long division and partial quotients.'},
'm4.4e':{big:'Dividing splits a total into equal groups; it is multiplication run backwards.',
  draw:['Write 92 ÷ 4. Draw 4 circles: those are the groups.','Put 20 in each circle (that uses 80). Write 92 − 80 = 12.','Share the 12: 3 more in each circle. Each circle now has 23.','Check with multiplication: 4 × 23 = 92.','Do 57 ÷ 5 the same way. Show the 2 that cannot be shared: 11 R2.'],
  like:'It is like dealing cards: give everyone the same number until you cannot give everyone one more.',
  miss:[['Gives a remainder bigger than the number of groups (57 ÷ 5 = 10 R7).','Ask "could everyone get one more?" If yes, keep sharing.'],['Loses track of the steps in long division.','Have him say "divide, multiply, subtract, bring down" out loud on each step.']],
  ask:[['What multiplication fact helps you with 72 ÷ 8?','8 × 9 = 72.'],['What does the R2 in 57 ÷ 5 = 11 R2 mean?','Two are left over that cannot make another full group.'],['How can you check your division?','Multiply back and add the remainder.']],
  next:'Fractions are division (3/4 means 3 ÷ 4), and word problems ask him to decide when to divide.'},
'm4.4h':{big:'Read the story first, then decide: put equal groups together (multiply) or split a total into equal groups (divide).',
  draw:['Read only the last sentence and underline what it asks for.','Draw a bar for the whole amount and cut it into equal boxes.','Label what is known: the number of boxes, the size of a box, or the total.','If the total is missing, multiply. If a box or the number of boxes is missing, divide.','Remainders: 27 kids, 6 seats in a van. 27 ÷ 6 = 4 R3, and the 3 leftover kids still need a ride, so the answer is 5 vans. Write the answer as a sentence with a unit and ask "does that make sense?"'],
  like:'A word problem is a little story with a missing piece; the bar model is the picture of the story so you can see the hole.',
  miss:[['Grabs the two numbers and adds them.','Ask "are these equal groups?" and make him draw the bar before any numbers.'],['Leaves out what the remainder means (27 kids, 6 seats: answers 4 vans).','Ask "is everyone on a van?" The 3 leftover kids need one more.']],
  ask:[['Is this problem putting groups together or splitting a total?','He names multiply or divide and points to the clue in the story.'],['What does your answer mean in the story?','A sentence with the unit, like "348 miles".'],['What do we do with the leftover here?','He decides: one more group, or drop it, from the story.']],
  next:'Every grade after this uses rates like miles per hour, and the bar model grows into ratios in 6th grade.'},
'm4.3':{big:'A fraction is equal parts of one whole: the bottom number says how many parts, the top says how many you have.',
  draw:['Draw two bars the same length. Cut one into 4 equal parts and one into 8.','Shade 3/4 of the first bar and 6/8 of the second. They line up: equal amounts.','Write 3/4 = 6/8 and show ×2 on the top and the bottom.','Draw a number line from 0 to 1 cut into fourths. Hop 3 jumps to land on 3/4.','Compare 3/4 and 5/8: change 3/4 to 6/8. 6/8 is more than 5/8.'],
  like:'A fraction is a pizza: the bottom number is how many slices it is cut into, the top is how many slices you get.',
  miss:[['Thinks 1/8 is bigger than 1/4 because 8 is bigger than 4.','Draw both pizzas. More slices means smaller slices.'],['Adds the bottoms when adding fractions (1/4 + 2/4 = 3/8).','Ask "did the pieces change size?" Same pieces, same bottom.']],
  ask:[['Why is 1/3 bigger than 1/5?','The whole is cut into fewer, bigger pieces.'],['How do you know 2/3 and 4/6 are the same amount?','Draw it or "times 2 on top and bottom".'],['Where does 1/2 go on a number line from 0 to 1?','Right in the middle.']],
  next:'Fractions turn into decimals and percents, and they are the start of ratios in middle school.'},
'm4.5':{big:'Perimeter is the distance around a shape; area is the space inside it, counted in squares.',
  draw:['Draw a 5 by 3 rectangle on grid lines.','Trace the edge with a colored pencil and count: 5 + 3 + 5 + 3 = 16. That is perimeter.','Shade the inside and count squares: 3 rows of 5 = 15. That is area, in square units.','Write the short rules: A = l × w, P = 2 × l + 2 × w.','Missing side: area 36, one side 9. Write 9 × ? = 36, so the other side is 4.'],
  like:'Perimeter is the fence around a yard; area is the grass you have to mow inside it.',
  miss:[['Mixes up the two: multiplies for perimeter or adds for area.','Ask "fence or grass?" before he picks the rule.'],['Forgets the units or writes feet for area.','Area is in square units. Ask him to draw one of the squares.']],
  ask:[['Would you need area or perimeter to buy carpet?','Area: it covers the inside.'],['A square has sides of 6 feet. What is its perimeter?','24 feet (4 sides of 6).'],['Area is 24 and one side is 4. What is the other side?','6, because 4 × 6 = 24.']],
  next:'Volume in 5th grade is area times height, and triangle area in 6th grade starts from this rectangle.'},
'r4.9d':{big:'The central idea is what the whole text is mostly about; the details are the proof.',
  draw:['Draw an umbrella. Write the central idea on the canopy.','Draw 3 raindrops under it and write one detail in each.','Test each answer choice: does it cover the whole text, or only one paragraph?','For cause and effect, draw a box, an arrow, and a box: cause → effect.','Circle the signal words in the text: because, so, as a result.'],
  like:'The central idea is an umbrella: every detail has to fit under it.',
  miss:[['Picks one interesting detail as the main idea.','Ask "does that cover the whole article?" Have him check the first and last paragraphs.'],['Flips cause and effect.','Ask "which happened first?" The cause comes first.']],
  ask:[['In one sentence, what is this mostly about?','A sentence that fits every paragraph.'],['Which detail proves that?','He points to a sentence in the text.'],['What caused this, and what happened because of it?','Cause first, effect second, linked with "because" or "so".']],
  next:'Middle school writing asks for a central idea with proof, the same umbrella turned into a paragraph.'},
'r4.8':{big:'Plot is what happens, characters change because of it, and the theme is the life lesson said as a full sentence.',
  draw:['Draw a mountain: beginning, problem, rising action, the top (climax), falling action, ending.','Write one event from the story at each spot.','Draw the character twice: at the start and at the end. Write one word for each (scared, brave).','Under it, write what changed them.','Turn that change into a sentence about life: that is the theme.'],
  like:'Theme is the lesson a story would put on a poster, not the name of the poster.',
  miss:[['Gives a one-word theme ("courage").','Ask "what about courage?" A theme is a full sentence.'],['Retells the plot when asked for the theme.','If his answer has character names in it, it is probably plot, not theme.']],
  ask:[['How was the character different at the end?','Two clear words for before and after.'],['What made them change?','An event from the story.'],['What lesson could a reader use in real life?','A full sentence with no character names.']],
  next:'Every novel in middle and high school, and essays about books, use plot, character change and theme.'},
'r4.11d':{big:'A verb\'s tense tells when something happens, and the time clue in the sentence decides it.',
  draw:['Draw a timeline with three spots: yesterday, now, tomorrow.','Write a time clue under each: last night, every day, next week.','Write "jump" in all three: jumped, jumps, will jump.','Make a short list of rule-breakers: run → ran, catch → caught, bring → brought, swim → swam.','Read a sentence, find the time clue, and put the verb on the timeline.'],
  like:'Tense is a time machine: the time clue tells the verb which year to travel to.',
  miss:[['Adds -ed to an irregular verb ("catched").','Ask "does it sound right if you say it out loud?" Then check the rule-breaker list.'],['Ignores the time clue and uses the present tense.','Have him circle the time word first, then pick the verb.']],
  ask:[['What word in this sentence tells you when?','He points to the time clue.'],['What is the past of "bring"?','Brought.'],['How do you make "chase" past tense?','Add -d: chased.']],
  next:'Clear tenses make his writing easy to follow, and the rule-breakers come back in every grade.'},
'r4.6':{big:'An inference is a smart guess built from a clue in the text plus what you already know, and you can prove it.',
  draw:['Make three columns: It says, I know, So.','Write a clue from the text in "It says" (she grabbed her umbrella and frowned).','Write what he already knows in "I know" (frowning means unhappy, dark sky means rain).','Write the guess in "So" (she is not happy it might rain).','Circle the sentence in the text that proves it.'],
  like:'Inferring is detective work: a detective never guesses without a clue to point to.',
  miss:[['Picks an answer that could be true but has no clue in the text.','Ask "show me the sentence." No sentence means it is a guess.'],['Copies a sentence from the text as the inference.','An inference adds what he knows. Ask "what does that tell you?"']],
  ask:[['What clue made you think that?','He points to words in the text.'],['What do you know that helped?','Something from his own life.'],['Could another answer also fit the clue?','He compares and picks the one with the best proof.']],
  next:'Science data, history sources and even word problems ask him to read between the lines.'},
'r4.3':{big:'Most new words can be figured out from the sentence around them and the parts inside them.',
  draw:['Write the sentence with the new word and box the word.','Underline the clue words near it (a definition, an example, or "but" for an opposite).','Split the word into parts: un + predict + able.','Write what each part means: not + tell before + can be.','Put the guess in place of the word and read the sentence. Does it still make sense?'],
  like:'A new word is a locked door; the sentence around it and the word parts are the keys.',
  miss:[['Guesses from what the word looks like ("desolate sounds like chocolate").','Ask "what clue in the sentence helped you?"'],['Stops reading at the hard word.','Have him read the whole sentence and the next one before guessing.']],
  ask:[['What clue in the sentence helped you?','A definition, an example or an opposite word.'],['What does "re-" mean in "rebuild"?','Again.'],['Does your meaning make sense when you swap it in?','He rereads the sentence with his word.']],
  next:'Science and history are full of new words, and roots like geo-, bio- and -ology come next.'},
's4.6':{big:'Matter is anything with mass that takes up space; in a mixture each part keeps its own properties, so you can separate them.',
  draw:['Draw three boxes: solid, liquid, gas. Draw dots tight, loose and far apart.','Draw a jar of sand, iron filings and salt mixed together.','Draw the steps to separate it: magnet, then water and a filter, then let the water dry up.','Write 100 g water + 20 g salt = 120 g.','Circle it: mass is saved even when salt seems to disappear.'],
  like:'A mixture is like a bag of trail mix: you can still pick out the raisins.',
  miss:[['Thinks dissolved salt is gone.','Ask "where did it go?" and let the water dry up on a plate.'],['Mixes up the states of matter.','Ask whether it keeps its shape (solid), takes the shape of its container (liquid) or fills the space (gas).']],
  ask:[['How would you get the iron out of a mixture?','A magnet.'],['Is a solution a kind of mixture?','Yes, the parts can be separated again.'],['What property did you use to separate it?','Magnetic, size, or dissolving.']],
  next:'Middle school chemistry starts here: particles, mixtures and mass being saved.'},
's4.7':{big:'A force is a push or a pull; forces start, stop, speed up, slow down or turn things.',
  draw:['Draw a box with two arrows the same size pointing opposite ways. Write "balanced: no change".','Make one arrow longer. Write "unbalanced: it moves toward the bigger push".','Draw a ramp with a toy car on carpet and on wood. The wood car goes farther.','Label the arrow that slows it: friction.','Draw a magnet pulling a paper clip from a distance. Write "no touching needed".'],
  like:'Forces are a tug of war: the stronger side wins, and a tie means nobody moves.',
  miss:[['Thinks a still object has no forces on it.','Ask "what is holding up the book on the table?" Gravity and the table push both ways.'],['Changes two things at once in a test.','Ask "if both changed, which one made the difference?"']],
  ask:[['Why does a car roll farther on wood than on carpet?','Less friction on smooth wood.'],['What force pulls a ball back down?','Gravity.'],['How would you make this test fair?','Change one thing and keep the rest the same.']],
  next:'Middle school measures forces and motion with numbers, and then physics explains bikes and rockets.'},
's4.8':{big:'Energy makes things happen; it changes form, but it never just disappears.',
  draw:['Draw a flashlight. Write the energy chain: stored → electrical → light and heat.','Draw a circuit: battery, wire, bulb, wire, back to the battery. Color the closed loop.','Draw a gap in the loop. Write "open: the bulb goes out".','Draw a spoon in hot cocoa and write "metal is a conductor".','Draw a rubber band shaking. Write "sound is vibration".'],
  like:'Electricity is like a race track: the cars only keep going if the track is a full loop.',
  miss:[['Thinks a circuit works with only one wire.','Trace the path with his finger. It has to get back to the battery.'],['Says energy is "used up".','Ask "where did it go?" It changed into heat or light.']],
  ask:[['Why does the bulb go out when the switch is open?','The loop is broken.'],['Is a plastic spoon a conductor or an insulator?','Insulator.'],['What energy changes happen in a toaster?','Electrical to heat (and some light).']],
  next:'Energy comes back in every grade of science, from 6th grade energy chains to physics.'},
's4.10':{big:'Earth\'s surface changes in three steps: weathering breaks rock, erosion moves the pieces, and deposition drops them.',
  draw:['Draw a rock on a hill. Draw a crack with ice in it: weathering.','Draw a river carrying small pieces downhill: erosion.','Draw the pieces piling up where the river meets the sea: deposition (a delta).','Write the three words in order with arrows: break → move → drop.','Draw grass roots holding soil and write "slows erosion".'],
  like:'It is like a cookie: you break it (weathering), carry the crumbs (erosion), and drop them on the floor (deposition).',
  miss:[['Uses weathering and erosion as the same word.','Ask "is it breaking, or moving?"'],['Thinks it always happens fast.','Ask about a canyon: most changes take a very long time.']],
  ask:[['What breaks rock apart?','Water, ice, wind, plant roots.'],['What moves the pieces?','Water, wind, ice, gravity.'],['How do plants protect the ground?','Roots hold the soil in place.']],
  next:'Landforms, rock layers and natural hazards in middle school all build on these three words.'},
's4.9':{big:'Earth spins and the Moon circles Earth, and these motions make patterns we can predict: day and night, shadows and Moon phases.',
  draw:['Draw the Sun on the left, Earth in the middle, and a circle around Earth for the Moon\'s path.','Shade the half of the Moon facing the Sun, at 4 spots on its path.','Draw what we see from Earth at each spot: new, first quarter, full, third quarter.','Draw a stick and its shadow in the morning (long), at noon (short) and in the evening (long the other way).','Write the order of the phases from new to full and back.'],
  like:'Hold a ball near a lamp in a dark room and turn slowly around it: the lamp always lights the half facing it, and you see more or less of that lit half.',
  miss:[['Thinks Earth\'s shadow makes the phases.','Ask "what lights the Moon?" Half is always lit by the Sun; the phase is how much of that half we see.'],['Thinks shadows point toward the Sun.','Go outside with a pencil: the shadow points away from the Sun.']],
  ask:[['Why do we have day and night?','Earth spins.'],['When are shadows the shortest?','Around noon, when the Sun is highest.'],['About a week after a first quarter Moon, what do we see?','About a full Moon.']],
  next:'Seasons, tides and the solar system in middle school come from these same motions.'},
's4.10c':{big:'Weather is what the air is doing today; climate is the usual pattern over many years.',
  draw:['Draw two boxes: "today" and "usually". Write "95°F and sunny" in today and "hot, humid summers" in usually.','Draw a storm recipe: water drop (moisture) + rising arrow (warm air going up) + cold front line (lift).','Draw the water cycle: Sun, evaporation up, cloud, rain down.','Draw the tools: thermometer (temperature), rain gauge (rain), barometer (air pressure), wind vane (wind direction), anemometer (wind speed).','Write one sentence: falling pressure often means a storm is coming.'],
  like:'Weather is your mood today; climate is your personality.',
  miss:[['Calls one hot day "climate".','Ask "is that one day, or many years?"'],['Cannot name what each tool measures.','Point at a picture of each tool and have him say what it measures.']],
  ask:[['Is "it snowed today" weather or climate?','Weather.'],['What does a storm need?','Moisture, warm air going up, and something to lift it.'],['What tool measures rain?','A rain gauge.']],
  next:'Earth science in middle school covers fronts, air masses and climate patterns.'},
's4.12':{big:'Energy starts with the Sun: producers make food, consumers eat to get energy, and decomposers recycle what dies.',
  draw:['Draw the Sun, then grass, then a rabbit, then a fox, with arrows pointing to the eater.','Write "producer" under the grass and "consumer" under the animals.','Add a mushroom off to the side: decomposer.','Draw a second chain that shares the rabbit, and connect them: a web.','Cross out the rabbits and ask what happens to the grass and the fox.'],
  like:'Energy in a food chain is like a hand-me-down: it gets passed from the plant to each eater in turn.',
  miss:[['Draws the arrows backward (fox → rabbit).','Ask "where does the energy go?" The arrow points to the eater.'],['Forgets that plants make their own food.','Ask "what does grass eat?" Sunlight, air and water.']],
  ask:[['In the food chain grass → rabbit → fox, which living thing is the producer?','The grass: it makes its own food from sunlight.'],['If the frogs disappeared, what would happen to the snakes?','Fewer snakes: they lose food.'],['What do decomposers do?','Break down dead things and return nutrients to the soil.']],
  next:'Ecosystems in 5th and 6th grade build bigger webs and energy pyramids.'},
's4.13':{big:'Every part of a living thing has a job that helps it survive.',
  draw:['Draw a plant: roots, stem, leaves, flower.','Write each part\'s job next to it: roots drink water, stem carries it, leaves make food, flowers make seeds.','Draw two pots: one in light, one in a dark closet. The dark one is pale and floppy.','Draw a life cycle circle: seed → sprout → plant → flower → seed.','Draw a duck foot and write "webbed: good for swimming".'],
  like:'A living thing is like a team: every player has a job, and the team needs all of them.',
  miss:[['Says plants get food from the soil.','Ask "what do leaves do?" Leaves make food from light, air and water.'],['Names a part but not its job.','Ask "how does that help it live?"']],
  ask:[['A plant is kept in a dark closet for a week. Why does it grow pale and weak?','No light, so the leaves could not make food.'],['How do a hawk\'s talons help it?','Grabbing and holding food.'],['What are the steps of a plant\'s life cycle?','Seed, sprout, plant, flower, seed.']],
  next:'Cells, body systems and adaptations in middle school start from "each part has a job".'},
'ss4.6':{big:'Texas has four regions, set apart by land, climate and resources: Coastal Plains, North Central Plains, Great Plains, and Mountains and Basins.',
  draw:['Draw a rough Texas outline (use the map in the lesson).','Put four dots: Houston (southeast), Fort Worth (north center), Amarillo (the Panhandle, at the top), El Paso (the far west tip).','Color around each dot: Coastal Plains along the Gulf and up the east side, North Central Plains above and west of it, Great Plains in the Panhandle and down the middle-west, Mountains and Basins at the west tip.','Draw an arrow from the Gulf toward El Paso: "higher and drier".','Write one fact in each region, and star the region your family lives in.'],
  like:'The regions are like stairs going up from the Gulf: each step west is higher and drier.',
  miss:[['Mixes up the two plains regions.','Ask "which one has Fort Worth and rolling prairies?" That is North Central Plains; the Great Plains are the high, flat Panhandle.'],['Forgets why the regions differ.','Ask "what changes as you go west?" Rain and height.']],
  ask:[['Which region has mountains and little rain?','Mountains and Basins.'],['Which region has Amarillo and the flat, high Panhandle?','The Great Plains.'],['Why is East Texas greener than West Texas?','More rain.']],
  next:'Where people settle depends on these regions, and 7th grade Texas history comes back to them.',
  ws:[['Houston and Corpus Christi are in which region?','Coastal Plains','Great Plains','Mountains and Basins','North Central Plains','Both cities are near the Gulf of Mexico.'],
    ['Guadalupe Peak, the highest point in Texas, is in which region?','Mountains and Basins','Coastal Plains','North Central Plains','Great Plains','It is in the far west, in the Guadalupe Mountains.'],
    ['As you travel from the Gulf of Mexico toward El Paso, the land mostly gets...','Higher and drier','Lower and wetter','Flatter and greener','Closer to the ocean','Rain drops and the land rises going west.'],
    ['Which region is known for oil, cattle ranches and the city of Wichita Falls?','North Central Plains','Coastal Plains','Mountains and Basins','The Gulf of Mexico','Wichita Falls sits on the rolling prairies of the North Central Plains.'],
    ['The Big Thicket, a thick forest with lots of rain, is in which region?','Coastal Plains','Great Plains','Mountains and Basins','North Central Plains','The Big Thicket is in the rainy east, part of the Coastal Plains.']]},
'ss4.7':{big:'People settle where they can meet their needs: water, good land, a livable climate, resources and ways to travel and trade.',
  draw:['Draw a river and put three houses next to it.','Write the needs around them: water, farmland, trade, jobs.','Draw a "push" arrow away (drought, floods) and a "pull" arrow toward (jobs, land).','Draw an oil well and write "Spindletop 1901: a boomtown".','Draw a dam and write "people change the land too".'],
  like:'People pick a place to live the way animals pick a nest: near water, food and safety.',
  miss:[['Thinks people settle anywhere at random.','Ask "what would you need to live there?"'],['Mixes up push and pull factors.','Ask "does that make people want to leave or come?"']],
  ask:[['Why did so many cities grow by rivers?','Water for drinking, farming and travel.'],['What pulled people to Beaumont in 1901?','Oil at Spindletop.'],['How do people change the land to live there?','Dams, levees, air conditioning, raised houses.']],
  next:'7th grade Texas history and 8th grade US history ask "why did people move here?" again and again.'},
'ss4.map':{big:'Maps share a few tools so anyone can read them: a compass rose, a legend, a scale and a grid.',
  draw:['Draw a compass rose: N at the top, then E, S, W clockwise ("Never Eat Soggy Waffles").','Add the in-between directions: NE, SE, SW, NW.','Draw a tiny map with a legend: a star for a city, a blue line for a river.','Draw a scale bar: 1 inch = 50 miles. Measure 3 inches: 150 miles.','Draw a grid with letters across and numbers down, and find B4.'],
  like:'A map is a set of directions in picture form, and the legend is its dictionary.',
  miss:[['Says "up" for north on any map without checking the compass rose.','Ask him to find the compass rose first.'],['Skips the legend.','Before any question, have him read the legend out loud.']],
  ask:[['Which way do you go from Houston to Amarillo?','Northwest.'],['If 1 inch is 50 miles, how far is 4 inches?','200 miles.'],['What does the legend tell you?','What the symbols mean.']],
  next:'Geography, history and earth science all use maps, and so do weather radar and GPS.'},
'p3.2':{big:'Each place is worth 10 times the place to its right, up to 100,000, and rounding finds the closer friendly number.',
  draw:['Draw a 4-box chart: thousands, hundreds, tens, ones. Write 3,482 in it.','Say each digit\'s worth: 3,000 + 400 + 80 + 2.','Draw a number line from 480 to 490 with 485 in the middle.','Put 483 on it and ask which end is closer: 480.','Practice one more: 657 to the nearest hundred is 700.'],
  like:'Places are like floors in a building: each floor up is worth 10 of the floor below.',
  miss:[['Reads 3,482 as "three four eight two".','Have him say it with places: three thousand four hundred eighty-two.'],['Rounds 483 to 490.','Ask "is 3 less than 5?" Then it rounds down.']],
  ask:[['What is the 4 worth in 3,482?','400.'],['Round 657 to the nearest hundred.','700.'],['Which is greater, 2,019 or 2,109?','2,109.']],
  next:'4th grade place value goes to the millions with the same chart.'},
'p3.3':{big:'A fraction names equal parts of a whole: the bottom says how many equal parts, the top says how many you have.',
  draw:['Draw a rectangle cut into 4 equal parts. Shade 1: write 1/4.','Draw a circle cut into 2 parts that are NOT equal. Cross it out: not halves.','Draw a bar of 4 and a bar of 8, the same length. Shade 1/4 and 2/8. Same amount.','Draw a number line 0 to 1 cut into thirds. Mark 2/3.','Compare 3/6 and 5/6: same-size pieces, so 5/6 is more.'],
  like:'A fraction is sharing a brownie fairly: if the pieces are not equal, it is not a fraction.',
  miss:[['Counts pieces that are not equal.','Ask "are all the pieces the same size?"'],['Reads the shaded parts as the bottom number.','Bottom = all the pieces. Have him count all of them first.']],
  ask:[['What does the 4 in 3/4 mean?','The whole is cut into 4 equal parts.'],['Which is more, 2/6 or 4/6?','4/6.'],['Is 1/2 the same as 2/4?','Yes, draw it.']],
  next:'4th grade fractions add, compare and find equal fractions using these same bars.'},
'p3.4a':{big:'Adding and subtracting within 1,000 works place by place: hundreds, tens, ones.',
  draw:['Write 356 + 278 and draw three columns: hundreds, tens, ones.','Add each column: 500, 120, 14.','Add the parts: 500 + 120 + 14 = 634.','For 503 − 268, draw a number line and jump up from 268 to 300 (32), then to 503 (203): 235.','Check: 268 + 235 = 503.'],
  like:'Adding by place value is sorting coins: add the dollars, the dimes and the pennies, then put them together.',
  miss:[['Subtracts the smaller digit from the bigger in each column (503 − 268 = 365).','Check by adding back: 268 + 365 is not 503.'],['Forgets to carry a ten.','Have him write each column\'s full sum (14) before combining.']],
  ask:[['How can you check a subtraction?','Add the answer back.'],['Is 356 + 278 closer to 600 or 700?','600: estimate 350 + 280 = 630 (the exact sum is 634).'],['Why did you regroup here?','A column added up to 10 or more.']],
  next:'Multi-digit multiplication adds up partial products, so fast, careful adding matters there.'},
'p3.4d':{big:'Multiplication is equal groups, and an array shows the groups as rows.',
  draw:['Draw 4 plates with 3 cookies each. Count: 12. Write 4 × 3 = 12.','Draw the same as an array: 4 rows of 3 dots.','Turn the paper: 3 rows of 4. Same total.','Write it as adding: 3 + 3 + 3 + 3 = 12.','Make up a story for 5 × 2 together.'],
  like:'Equal groups are like egg cartons: every row holds the same number.',
  miss:[['Groups are not equal in his drawing.','Ask "does every plate have the same number?"'],['Adds the two numbers (4 × 3 = 7).','Draw the plates: 4 plates of 3 is not 7.']],
  ask:[['What does 4 × 3 mean?','4 groups of 3.'],['How many dots in 5 rows of 6?','30.'],['Can you show 2 × 6 another way?','6 × 2, or 6 + 6.']],
  next:'Multiplication facts and the area model both come from these arrays.'},
'p3.4j':{big:'Division asks how many in each equal group, or how many groups, and every division fact has a multiplication partner.',
  draw:['Draw 12 dots. Circle them into groups of 3: 4 groups. Write 12 ÷ 3 = 4.','Draw 3 circles and share the 12 dots: 4 in each.','Write the fact family: 3 × 4, 4 × 3, 12 ÷ 3, 12 ÷ 4.','Skip count by 6 to 42 on fingers: 7 skips, so 42 ÷ 6 = 7.','Practice: 35 ÷ 5.'],
  like:'Division is sharing snacks fairly with friends.',
  miss:[['Cannot connect it to multiplication.','Ask "what times 6 makes 42?"'],['Writes the numbers in the wrong order (3 ÷ 12).','Say it as a story: 12 cookies shared by 3.']],
  ask:[['What multiplication fact helps with 28 ÷ 4?','4 × 7 = 28.'],['24 shared by 6 friends: how many each?','4.'],['What is 0 ÷ 5?','0.']],
  next:'Long division in 4th grade repeats these facts over and over.'},
'p3.4k':{big:'A one-step word problem asks for one operation: multiply to join equal groups, divide to split a total.',
  draw:['Read the question sentence and underline it.','Draw boxes for the groups and write the number in each.','Ask: do we know the total? If not, multiply. If we do, divide.','Write the number sentence and the answer with a unit.','Reread the question: did we answer it?'],
  like:'It is like a recipe card: the question tells you which step to take.',
  miss:[['Adds whenever he sees two numbers.','Ask "are these equal groups?"'],['Leaves off the unit.','Ask "6 what?"']],
  ask:[['Are we putting groups together or splitting a total?','He picks and explains.'],['What does your answer mean in the story?','A sentence with a unit.'],['How can you check it?','Use the opposite operation.']],
  next:'4th grade word problems have bigger numbers and two steps, built on this one-step habit.'},
'p3.6c':{big:'Area counts the squares inside a shape (rows times columns); perimeter adds up the sides around it.',
  draw:['Draw a 4 by 3 grid. Count the squares: 12. Write rows × columns = 4 × 3 = 12.','Trace around the outside and add: 4 + 3 + 4 + 3 = 14.','Label them: inside = area, around = perimeter.','Draw a room shape and ask which one you need for a rug (area).','Draw a fence and ask which one you need (perimeter).'],
  like:'Area is the tiles on a floor; perimeter is the baseboard around the room.',
  miss:[['Counts the squares on the edge as perimeter.','Perimeter is the length of the edge lines, not the squares.'],['Multiplies for perimeter.','Ask "fence or floor?"']],
  ask:[['How many squares are in 5 rows of 2?','10.'],['What is the perimeter of a 5 by 2 rectangle?','14.'],['Which one do you need to paint a wall?','Area.']],
  next:'4th grade uses the formulas A = l × w and P = 2l + 2w, the same counting written short.'},
'p3.6a':{big:'Shapes are sorted by their parts: sides, corners and faces.',
  draw:['Draw a triangle, a square, a rectangle and a hexagon. Count sides and corners for each.','Sort them into "4 sides" and "not 4 sides".','Draw a cube and a cylinder. Point to a face, an edge and a corner on the cube.','Write "flat = 2D, solid = 3D".','Ask him to sort 3 things from the kitchen.'],
  like:'Sorting shapes is like sorting a sock drawer: you decide by a feature you can check.',
  miss:[['Thinks a square is not a rectangle.','Count: 4 sides and 4 square corners, so it is a special rectangle.'],['Mixes up 2D and 3D names (calls a cube a square).','Ask "can you hold it?" Solid means 3D.']],
  ask:[['How many sides does a hexagon have?','6.'],['Is a square a rectangle?','Yes.'],['How many faces does a cube have?','6.']],
  next:'4th grade measures angles and sorts shapes by parallel lines and right angles.',
  ws:[['How many sides does a pentagon have?','5','6','4','8','Penta means five.'],
    ['Which shape is 3D?','A cube','A square','A triangle','A circle','A cube is solid: you can hold it.'],
    ['How many faces does a cube have?','6','4','8','12','Top, bottom and four sides.'],
    ['Which shape has 4 equal sides and 4 square corners?','A square','A triangle','A hexagon','A trapezoid with one short side','That is the definition of a square.'],
    ['Which 3D shape looks like a can of soup?','A cylinder','A cone','A cube','A sphere','A cylinder has two circle faces and a curved side.'],
    ['How many corners (vertices) does a triangle have?','3','4','2','6','Tri means three.'],
    ['Which shape is a quadrilateral?','A rectangle','A triangle','A pentagon','A circle','Quadrilaterals have 4 sides.'],
    ['Which 3D shape has no flat faces at all?','A sphere','A cube','A cylinder','A pyramid','A sphere (a ball) is curved all over.'],
    ['A shape has 8 sides. What is it called?','An octagon','A hexagon','A pentagon','A square','Octo means eight, like an octopus with 8 arms.']]},
'p3.7':{big:'We measure time, liquid volume and weight with units, and we add or subtract them like any numbers.',
  draw:['Draw a clock showing 3:15. Add 45 minutes: 4:00.','Draw a number line of minutes from 3:15 to 4:00 with one jump of 45.','Draw a measuring cup and a jug: write milliliters and liters.','Draw a scale with grams and kilograms.','Practice: a movie starts at 2:30 and lasts 50 minutes. When does it end? (3:20)'],
  like:'Elapsed time is a car trip: start, the time you drive, and when you arrive.',
  miss:[['Adds minutes past 60 (3:15 + 45 = 3:60).','Remind him: 60 minutes make the next hour.'],['Uses the wrong unit size (a bathtub holds 5 milliliters).','Ask "is that a little or a lot?"']],
  ask:[['What time is 30 minutes after 4:45?','5:15.'],['Would you measure a pool in liters or milliliters?','Liters.'],['Which is heavier, 1 kilogram or 100 grams?','1 kilogram.']],
  next:'4th grade converts between units and solves two-step measurement problems.',
  ws:[['A movie starts at 2:30 and lasts 50 minutes. When does it end?','3:20','2:80','3:50','3:30','30 minutes gets to 3:00, then 20 more: 3:20.'],
    ['What time is 45 minutes after 3:15?','4:00','3:60','4:15','3:45','3:15 + 45 minutes = 4:00.'],
    ['Which unit would you use for the water in a bathtub?','Liters','Milliliters','Grams','Inches','A bathtub holds a lot, so liters.'],
    ['Which is heavier?','1 kilogram','100 grams','10 grams','500 grams','1 kilogram = 1,000 grams.'],
    ['Soccer practice is from 4:10 to 5:00. How long is it?','50 minutes','90 minutes','1 hour 10 minutes','40 minutes','From 4:10 to 5:00 is 50 minutes.'],
    ['Which unit is best for the weight of a paper clip?','Grams','Kilograms','Liters','Meters','A paper clip is very light: about 1 gram.'],
    ['A bottle holds 2 liters of juice. Which is true?','It holds more than a 500-milliliter cup','It holds less than 1 milliliter','It weighs 2 grams','It is 2 meters tall','1 liter = 1,000 milliliters, so 2 liters is 2,000 milliliters.'],
    ['Lunch starts at 11:50 and lasts 25 minutes. When does it end?','12:15','11:75','12:25','12:05','10 minutes to 12:00, then 15 more: 12:15.']]},
'p3.8':{big:'Graphs show data so we can compare it quickly; the scale tells what each mark is worth.',
  draw:['Draw a bar graph of favorite fruits with a scale of 2.','Read one bar that stops between lines: halfway means an odd number.','Draw a pictograph where one picture = 5.','Draw a dot plot of shoe sizes.','Ask a "how many more" question and answer it from the graph.'],
  like:'A graph is a scoreboard: one look tells you who is ahead.',
  miss:[['Counts the pictures instead of using the key (3 pictures = 3).','Ask "what is one picture worth?"'],['Reads the bar against the wrong line.','Have him slide a ruler across from the top of the bar.']],
  ask:[['A bar graph shows 8 kids picked apples and 5 picked bananas. How many more picked apples?','3 (8 − 5).'],['What does one picture stand for?','The key\'s number.'],['On a dot plot, how do you find the most common value?','Look for the tallest stack of dots.']],
  next:'4th grade uses tables, dot plots and stem-and-leaf plots with fractions and bigger data.',
  ws:[['In a pictograph, one apple picture stands for 5 votes. Apples have 4 pictures. How many votes?','20','4','9','45','4 pictures × 5 votes = 20.'],
    ['A bar graph uses a scale of 2. A bar stops halfway between 6 and 8. What number does it show?','7','6','8','14','Halfway between 6 and 8 is 7.'],
    ['Votes: dogs 12, cats 7, fish 3. How many more votes for dogs than cats?','5','19','4','9','12 − 7 = 5.'],
    ['Votes: dogs 12, cats 7, fish 3. How many votes in all?','22','19','15','12','12 + 7 + 3 = 22.'],
    ['A dot plot of shoe sizes: size 3 has 2 dots, size 4 has 6 dots, size 5 has 1 dot. Which size is most common?','Size 4','Size 3','Size 5','They are all the same','Size 4 has the most dots.'],
    ['In a pictograph, one star = 10 books. How many stars show 30 books?','3','30','10','13','30 ÷ 10 = 3.'],
    ['Why does a graph need a key or a scale?','To tell what each picture or line is worth','To make it colorful','To show the date','To name the author','Without a key, you cannot read the numbers.']]},
'p3.9':{big:'Money choices: earning income, saving, spending, and planning ahead.',
  draw:['Draw a jar labeled "income" with coins going in.','Draw two arrows out: "spend" and "save".','Write a small plan: earn $10, save $4, spend $6.','Draw a "wants" list and a "needs" list.','Ask what happens if he spends everything today.'],
  like:'Saving is planting a seed: a little now grows into something bigger later.',
  miss:[['Mixes up wants and needs.','Ask "could you live without it?"'],['Thinks saving means never spending.','Saving is spending later on purpose.']],
  ask:[['What is income?','Money you earn.'],['Why save some money?','For something bigger later, or for a surprise need.'],['Is a video game a want or a need?','A want.']],
  next:'4th grade adds budgets, fixed and variable expenses, and how a profit is made.',
  ws:[['Which is a need?','Food','A video game','A toy car','Candy','People need food to live.'],
    ['Which is a want?','A new skateboard','Water','A coat in winter','A place to live','You can live without a skateboard.'],
    ['You earn $10, save $4 and spend the rest. How much do you spend?','$6','$14','$4','$10','10 − 4 = 6.'],
    ['What is income?','Money you earn by working','Money you spend at a store','Money you lose','A bill you owe','Income is money coming in.'],
    ['You save $3 a week. How much do you have after 5 weeks?','$15','$8','$35','$53','3 × 5 = 15.'],
    ['Why is saving a good idea?','So you can buy something bigger later or handle a surprise need','So you never spend anything','Because money grows on trees','So you can borrow more','Saving is planning ahead.'],
    ['A toy costs $12. You have $7. How much more do you need to save?','$5','$19','$7','$4','12 − 7 = 5.'],
    ['Which is a way to earn income?','Mowing a neighbor\'s lawn for pay','Buying a snack','Losing a dollar','Borrowing a pencil','Income comes from work.']]},
'ss4.1':{big:'Where each American Indian group lived in Texas decided how it lived: farming in the rainy east, fishing on the coast, hunting buffalo on the plains, trading in the dry west.',
  draw:['Draw a rough Texas outline and shade the east green (rain) and the west tan (dry).','Write Caddo in the east with a corn stalk and a grass house.','Write Karankawa on the coast with a canoe and a fish.','Write Comanche and Apache on the plains with a buffalo and a tipi, and Jumano in the west with a trade arrow.','Write "Tejas = friend" and say where the name Texas came from.'],
  like:'Each group lived like a shopper who buys what the nearest store sells: the land around them was the store.',
  miss:[['Thinks all American Indians in Texas lived the same way.','Ask "what was the land like where they lived?" The answer explains their food and homes.'],['Mixes up who farmed and who moved around.','Ask "could you carry that house?" A tipi moves; a big grass house stays.']],
  ask:[['Why did the Caddo stay in one place?','They farmed in rainy East Texas.'],['Why did the Comanche use tipis?','They followed the buffalo and needed homes they could carry.'],['Where does the name Texas come from?','A Caddo word for friend, written Tejas.']],
  next:'Next come the explorers and missions, who met these same groups.'},
'ss4.2':{big:'Europeans came for gold, glory and God; Spain explored first, France tried to claim Texas, and Spain answered with missions and presidios.',
  draw:['Write three words across the top: gold, glory, God.','Draw a timeline: 1528 Cabeza de Vaca shipwrecked, 1540s Coronado searches for cities of gold, 1685 La Salle\'s French fort, 1718 San Antonio founded.','Draw a church and write "mission" under it.','Draw a fort and write "presidio" under it.','Draw an arrow from the French fort to the missions: Spain built them to hold the land.'],
  like:'Spain and France were like two kids saving seats: Spain put missions down to say "this spot is taken".',
  miss:[['Mixes up a mission and a presidio.','Ask "church or fort?" Mission = church, presidio = fort.'],['Thinks the explorers found cities of gold.','Ask what Coronado actually found: no cities of gold.']],
  ask:[['Why did Spain build missions in East Texas?','To keep France from claiming Texas.'],['What did Cabeza de Vaca do after his shipwreck?','He lived among American Indians and wrote about Texas.'],['What were the three reasons Europeans came?','Gold, glory, God.']],
  next:'Next, Mexico takes over from Spain and invites settlers, which leads to the Texas Revolution.'},
'ss4.3':{big:'When Santa Anna took away the settlers\' rights, Texans fought, declared independence on March 2, 1836, and won at San Jacinto.',
  draw:['Draw three boxes with arrows: cause → event → effect.','Fill them: Santa Anna threw out the constitution → war → Texas became its own country.','Draw a timeline: Gonzales (Oct 1835), Declaration (Mar 2, 1836), the Alamo falls (Mar 6), San Jacinto (Apr 21).','Put an X at the Alamo (lost) and a star at San Jacinto (won).','Write "Remember the Alamo!" over San Jacinto.'],
  like:'The Alamo was a loss that made people more determined: "Remember the Alamo!" pushed the Texans on at San Jacinto.',
  miss:[['Thinks Texans won at the Alamo.','Ask "who won at the Alamo?" Mexico. Texans won at San Jacinto.'],['Puts the dates out of order.','Have him put the four events on the timeline before answering.']],
  ask:[['What made the settlers fight Mexico?','Santa Anna took away their rights.'],['Where did Texas win its independence?','San Jacinto, April 21, 1836.'],['Why did "Remember the Alamo!" matter?','It fired up the Texans at San Jacinto.']],
  next:'Next, Texas is its own country for nine years before joining the United States.'},
'ss4.3c':{big:'Texas was its own country from 1836 to 1845, then joined the United States as the 28th state.',
  draw:['Draw a timeline: 1836 Republic, 1845 statehood, 1846–48 war with Mexico, the Rio Grande becomes the border.','Write the three presidents: Houston, Lamar, Jones.','Under Lamar write "schools, capital moved to Austin".','Make a list "Why join the U.S.?": debts, protection, settlers from the U.S.','Count the years of the Republic on his fingers: nine.'],
  like:'The Republic was like moving out on your own and then finding the bills too big to pay alone.',
  miss:[['Thinks Texas joined the U.S. right after San Jacinto.','Ask "how many years was Texas its own country?" Nine.'],['Mixes up the presidents.','Have him match one fact to each name.']],
  ask:[['Why did Texas want to join the United States?','Money troubles, protection, and many settlers came from the U.S.'],['Who moved the capital to Austin?','Mirabeau B. Lamar.'],['What river became the border after the war with Mexico?','The Rio Grande.']],
  next:'Next come the Civil War, Juneteenth, cattle drives and railroads.'},
'ss4.4':{big:'After the Civil War and Juneteenth, Texas grew on cattle drives and railroads.',
  draw:['Draw Texas and Kansas. Draw a cow in Texas with "$" and a bigger "$$$" in Kansas.','Draw a trail arrow north from Texas to the railroad in Kansas.','Draw a chuck wagon, a roll of barbed wire and a train, and write what each changed.','Write "June 19, 1865: Juneteenth" in a box.','Draw towns as dots along a railroad line.'],
  like:'A cattle drive was a long road trip to sell cows where they were worth the most.',
  miss:[['Mixes up Juneteenth and Texas Independence Day.','Ask "what happened on June 19, 1865?" Freedom for enslaved Texans; independence was March 2, 1836.'],['Forgets why towns grew along railroads.','Ask "what did the trains bring?" Trade and people.']],
  ask:[['Why drive cattle all the way to Kansas?','They were worth much more there, and the railroads were there.'],['What does Juneteenth remember?','June 19, 1865, when enslaved Texans learned they were free.'],['How did barbed wire change ranching?','Fences ended the open range.']],
  next:'Next, oil at Spindletop changes Texas in 1901.'},
'ss4.5':{big:'Oil at Spindletop in 1901 changed Texas fast; then came the hard times of the 1930s, World War II, and Johnson Space Center and Mission Control in Houston.',
  draw:['Draw an oil well gushing near Beaumont and write "Spindletop, 1901".','Draw arrows from it to jobs, towns and money.','Draw a dust cloud over the Panhandle and write "1930s: Dust Bowl and Great Depression".','Draw a ship and a plane and write "World War II: Texas built ships, planes and training bases". Then draw a rocket and write "Johnson Space Center and Mission Control, Houston".','Make a timeline: boom, hard times, World War II, the space age.'],
  like:'Spindletop was like finding a treasure chest in the backyard: suddenly everyone wanted to come to Texas.',
  miss:[['Places Spindletop in the wrong city.','Ask him to find Beaumont on a map: East Texas, near the coast.'],['Mixes up the boom and the hard times.','Have him put the three on a timeline first.']],
  ask:[['How did Spindletop change Texas?','An oil boom: jobs, towns and money.'],['What was the Dust Bowl?','Dry soil blowing away in the 1930s.'],['What NASA center is in Houston?','Johnson Space Center (home of Mission Control).']],
  next:'In science, oil connects to nonrenewable resources, and 7th grade Texas history comes back to all of this.'},
'ss4.13':{big:'Texas government has three branches: one makes laws, one carries them out, and one decides what they mean.',
  draw:['Draw three boxes in a row: Legislature, Governor, Courts.','Under them write: make it, do it, judge it.','Draw a balance between them: no branch gets all the power.','Draw a bluebonnet, a mockingbird and a pecan tree: state symbols.','List one thing a kid can do now: volunteer, write a letter, help clean a park.'],
  like:'Government is like a game: one group writes the rules, one runs the game, and one is the referee.',
  miss:[['Thinks the governor makes the laws.','Ask "who writes the rules?" The Legislature.'],['Thinks kids cannot help as citizens.','Ask what he could do this week to help.']],
  ask:[['Which branch makes laws?','The Legislature.'],['Who carries the laws out?','The governor (the executive branch).'],['What could you do to be a good citizen now?','Volunteer, help clean up, write to a leader.']],
  next:'5th grade studies the U.S. Constitution and its three branches, the same idea for the whole country.'},
'm4.2e':{big:'A decimal is another way to write tenths and hundredths: 0.7 is 7 tenths and 0.07 is 7 hundredths, just like dimes and pennies.',
  draw:['Draw a place value chart: ones . tenths | hundredths. Write 2.45 in it.','Say it like money: 2 dollars, 4 dimes, 5 pennies. Write $2.45 under it.','Draw a 10 by 10 grid. Shade 45 small squares: 45 hundredths = 0.45 = 45/100.','Draw a number line from 0 to 1 cut into 10 tenths. Put 0.3 and 0.65 on it.','Compare 0.5 and 0.45: write 0.5 as 0.50. 50 hundredths is more than 45 hundredths.'],
  like:'Decimals are money: the tenths place is dimes and the hundredths place is pennies, so 0.5 is 5 dimes and beats 0.45, which is 4 dimes and 5 pennies.',
  miss:[['Says 0.45 is bigger than 0.5 because 45 is bigger than 5.','Add a zero: 0.50 vs 0.45. Or ask "5 dimes or 4 dimes and 5 pennies?"'],['Writes 7 hundredths as 0.7.','Put it in the chart: hundredths is the second spot after the point, so 0.07.']],
  ask:[['Which is greater, 0.6 or 0.58? How do you know?','0.6, because 0.60 is 60 hundredths and 0.58 is 58 hundredths.'],['How do you write 3/10 as a decimal?','0.3.'],['What fraction is 0.25?','25/100 (also 1/4).']],
  next:'Adding and subtracting money, and 5th grade decimal multiplication, use this same place value chart.',
  ws:[['Which decimal means 7 hundredths?','0.07','0.7','7.0','0.70','Hundredths is the second place after the decimal point.'],
    ['Which is greater?','0.6','0.58','0.09','0.5','0.6 = 0.60, and 60 hundredths is more than 58 hundredths.'],
    ['How do you write 4/10 as a decimal?','0.4','0.04','4.10','40.0','4 tenths is 0.4.'],
    ['What is 0.35 written as a fraction?','35/100','35/10','3/5','3.5/100','0.35 is 35 hundredths.'],
    ['A number line from 0 to 1 is cut into 10 equal parts. A point sits on the 8th mark. What decimal is it?','0.8','0.08','8.0','0.18','Each mark is one tenth, so the 8th mark is 8 tenths.'],
    ['Put in order from least to greatest: 0.5, 0.45, 0.7','0.45, 0.5, 0.7','0.5, 0.45, 0.7','0.7, 0.5, 0.45','0.45, 0.7, 0.5','0.45 = 45 hundredths, 0.5 = 50 hundredths, 0.7 = 70 hundredths.'],
    ['Which money amount shows 2.09?','$2.09: 2 dollars and 9 pennies','$2.90: 2 dollars and 9 dimes','$29','$0.29','The 9 is in the hundredths (pennies) place.']]},
'm4.4a':{big:'To add or subtract big numbers and decimals, line up the places, then work from right to left, regrouping when a column needs it.',
  draw:['Write 4,368 + 2,795 in columns, ones under ones. Add from the right: 13 ones, write 3, carry 1 ten.','Keep going: 16 tens (write 6, carry 1), 11 hundreds (write 1, carry 1), 7 thousands. Answer 7,163.','For 6,002 − 2,457, draw the regroup: borrow from the thousands down to the ones. 6,002 becomes 5 thousands, 9 hundreds, 9 tens, 12 ones.','Subtract: 12 − 7 = 5, 9 − 5 = 4, 9 − 4 = 5, 5 − 2 = 3. Answer 3,545. Check: 3,545 + 2,457 = 6,002.','Decimals: line up the points. $12.75 + $3.50 = $16.25.'],
  like:'Columns are lanes on a road: ones stay in the ones lane, and a carry is a car moving one lane over.',
  miss:[['Lines up the numbers on the left, so the places do not match (342 + 1,250 with the 3 under the 1).','Ask "where are the ones?" Line up the right edges, or the decimal points.'],['Subtracts the smaller digit from the bigger one in each column (6,002 − 2,457 = 4,455).','Check by adding back: 4,455 + 2,457 is not 6,002.']],
  ask:[['Why do we start adding at the ones?','A carry moves left into the next place.'],['What is 5,000 − 1? Show me the regrouping.','4,999.'],['How can you check 7,163 − 2,795 = 4,368?','Add 4,368 + 2,795 and see if you get 7,163.']],
  next:'Multiplying bigger numbers ends by adding the partial products, so careful column adding matters there.',
  ws:[['What is 4,368 + 2,795?','7,163','6,063','7,063','6,163','From the right: ones 8 + 5 = 13 (write 3, carry 1), tens 6 + 9 + 1 = 16, hundreds 3 + 7 + 1 = 11, thousands 4 + 2 + 1 = 7.'],
    ['What is 6,002 − 2,457?','3,545','4,455','3,555','4,545','Regroup across the zeros, then subtract. Check: 3,545 + 2,457 = 6,002.'],
    ['What is $12.75 + $3.50?','$16.25','$15.25','$16.05','$47.75','Line up the decimal points: 12.75 + 3.50 = 16.25.'],
    ['A truck drove 1,248 miles in May and 2,617 miles in June. How many miles in all?','3,865 miles','3,765 miles','1,369 miles','3,855 miles','1,248 + 2,617 = 3,865.'],
    ['What is 9.4 − 2.75?','6.65','7.35','6.75','7.65','Write 9.4 as 9.40, then subtract: 9.40 − 2.75 = 6.65.'],
    ['Which is the best estimate for 5,912 + 3,089?','About 9,000','About 8,000','About 3,000','About 90,000','Round: 6,000 + 3,000 = 9,000.'],
    ['What is 10,000 − 3,250?','6,750','7,750','6,850','13,250','10,000 − 3,000 = 7,000, then 7,000 − 250 = 6,750.']]},
'm4.6':{big:'Geometry has its own words: points, lines, rays and angles; an angle measures a turn in degrees, and a line of symmetry folds a shape into two matching halves.',
  draw:['Draw a point, a line (arrows on both ends), a line segment (dots on both ends) and a ray (one dot, one arrow). Label each.','Draw two lines that never meet (parallel) and two that cross in a square corner (perpendicular).','Draw a right angle (a square corner, 90°), an acute angle (smaller) and an obtuse angle (bigger).','Draw a circle and shade a quarter of it: a quarter turn is 90°, a half turn 180°, a full turn 360°.','Draw a heart and a letter A. Fold each with a dashed line down the middle: that is a line of symmetry.'],
  like:'An angle is like opening a door: a little open is acute, a square corner is right, and wide open is obtuse.',
  miss:[['Thinks an angle with longer arms is bigger.','Draw the same angle with short and long arms. The opening (the turn) is the same.'],['Reads the wrong scale on a protractor (says 120° for a 60° angle).','Ask first "is it smaller or bigger than a square corner?" Then pick the number that matches.']],
  ask:[['What is the difference between a line and a ray?','A line goes on forever both ways; a ray has one end point.'],['How many degrees are in a right angle?','90.'],['How many lines of symmetry does a square have?','4.']],
  next:'Middle school geometry finds missing angles, measures triangles, and uses parallel lines in proofs.',
  ws:[['Which angle is smaller than a right angle?','An acute angle','An obtuse angle','A straight angle','A 120° angle','Acute angles are less than 90°.'],
    ['Two lines cross and make square corners. What are they?','Perpendicular','Parallel','Rays','Obtuse','Perpendicular lines meet at right angles.'],
    ['How many degrees are in a full turn?','360°','180°','90°','100°','A full circle is 360°.'],
    ['Which has exactly one end point?','A ray','A line','A line segment','A point','A ray starts at one point and goes on forever in one direction.'],
    ['How many lines of symmetry does a rectangle that is not a square have?','2','4','1','0','One line across the middle and one up the middle.'],
    ['An angle is 30° and another angle next to it is 45°. Together they make...','75°','15°','90°','135°','Angles that sit side by side add: 30 + 45 = 75.'],
    ['A triangle has one 90° angle. What kind of triangle is it?','A right triangle','An acute triangle','An obtuse triangle','An equal triangle','One right angle makes a right triangle.']]},
'm4.8':{big:'Units come in sizes, and converting means trading a big unit for many small ones: 1 foot is 12 inches, 1 meter is 100 centimeters, 1 hour is 60 minutes.',
  draw:['Draw a ruler: 1 foot = 12 inches. Draw 3 feet as 3 boxes of 12: 36 inches.','Make a small table: 1 yard = 3 feet, 1 pound = 16 ounces, 1 gallon = 4 quarts, 1 kilometer = 1,000 meters, 1 kilogram = 1,000 grams.','Write the rule: big unit to small unit, multiply. 5 meters = 5 × 100 = 500 centimeters.','Elapsed time: draw a number line from 2:40 to 4:15. Jump to 3:00 (20 min), to 4:00 (1 hour), to 4:15 (15 min). 1 hour 35 minutes.','Money: $5.00 − $3.65 = $1.35 change. Count up from $3.65 with coins to check.'],
  like:'Converting is like trading a dollar for dimes: you get more pieces, but the amount does not change.',
  miss:[['Divides when changing a big unit to a small one (3 feet = 1 inch).','Ask "will there be more inches or fewer?" More small pieces means multiply.'],['Counts minutes as if an hour had 100 (2:40 to 3:15 is 75 minutes).','Jump to the next whole hour first, then add the rest.']],
  ask:[['How many inches are in 4 feet?','48.'],['How many minutes from 9:45 to 10:30?','45 minutes.'],['Which is longer, 2 meters or 150 centimeters?','2 meters (200 centimeters).']],
  next:'5th grade converts in both directions and uses decimals with metric units.',
  ws:[['How many inches are in 4 feet?','48 inches','16 inches','40 inches','8 inches','1 foot = 12 inches, so 4 × 12 = 48.'],
    ['How many centimeters are in 3 meters?','300 centimeters','30 centimeters','3,000 centimeters','103 centimeters','1 meter = 100 centimeters.'],
    ['A game starts at 2:40 and ends at 4:15. How long is it?','1 hour 35 minutes','1 hour 75 minutes','2 hours 25 minutes','1 hour 25 minutes','20 minutes to 3:00, 1 hour to 4:00, then 15 more: 1 hour 35 minutes.'],
    ['How many ounces are in 2 pounds?','32 ounces','16 ounces','20 ounces','24 ounces','1 pound = 16 ounces, so 2 × 16 = 32.'],
    ['Which unit is best for the weight of a backpack?','Pounds','Ounces','Miles','Gallons','A backpack weighs a few pounds; ounces are for light things.'],
    ['A jug holds 3 gallons. How many quarts is that?','12 quarts','6 quarts','7 quarts','30 quarts','1 gallon = 4 quarts, so 3 × 4 = 12.'],
    ['You pay for a $3.65 snack with a $5 bill. How much change?','$1.35','$2.35','$1.45','$8.65','5.00 − 3.65 = 1.35.']]},
'm4.9':{big:'Data tables and plots organize information so you can answer questions with it, like how many in all or how many more.',
  draw:['Write data: hours of sleep for 8 kids: 8, 9, 9, 10, 8, 9, 7, 9.','Make a frequency table: 7 (1), 8 (2), 9 (4), 10 (1).','Turn it into a dot plot: a number line from 7 to 10 with a dot for each kid.','Make a stem-and-leaf plot for test scores 72, 75, 81, 86, 86, 90: stems 7, 8, 9.','Ask two questions: how many kids sleep 9 or more hours (5)? How many more sleep 9 than 8 (2)?'],
  like:'A data table is a sorting tray: once everything is in its cup, counting is easy.',
  miss:[['Reads a stem-and-leaf row as single digits (7 | 2 5 read as 7, 2, 5).','Ask him to say each full number: stem 7, leaf 2 is 72.'],['Counts the categories instead of the dots (says 4 kids because there are 4 numbers).','Ask "how many dots are there in all?"']],
  ask:[['What does 8 | 1 6 6 mean in a stem-and-leaf plot?','81, 86 and 86.'],['On a dot plot, how do you find how many in all?','Count every dot.'],['A table says 9 kids like soccer and 4 like tennis. How many more like soccer?','5.']],
  next:'5th and 6th grade add scatterplots, mean, median and range to the same data tools.',
  ws:[['A frequency table: 7 hours (1 kid), 8 hours (2 kids), 9 hours (4 kids), 10 hours (1 kid). How many kids are in the table?','8','4','34','10','Add the counts: 1 + 2 + 4 + 1 = 8.'],
    ['In a stem-and-leaf plot, what does 8 | 1 6 6 show?','81, 86, 86','8, 1, 6, 6','816','18, 68, 68','Each leaf joins its stem: 81, 86, 86.'],
    ['A dot plot of pets: 0 pets (3 dots), 1 pet (5 dots), 2 pets (2 dots). How many kids have at least 1 pet?','7','5','10','3','5 + 2 = 7.'],
    ['Test scores: 72, 75, 81, 86, 86, 90. Which score happens most often?','86','90','81','72','86 shows up twice.'],
    ['A table: soccer 9, tennis 4, swimming 6. How many more chose soccer than swimming?','3','5','15','2','9 − 6 = 3.'],
    ['Lengths of 4 leaves: 1/4 inch, 1/2 inch, 1/2 inch, 3/4 inch. How many leaves are longer than 1/4 inch?','3','2','4','1','1/2, 1/2 and 3/4 are all longer than 1/4.'],
    ['Which display shows every value as a dot over a number line?','A dot plot','A stem-and-leaf plot','A frequency table','A map key','A dot plot puts one dot over each value.'],
    ['Jumps in feet: 4, 5, 5, 6, 8. What is the difference between the longest and the shortest jump?','4 feet','3 feet','8 feet','5 feet','8 − 4 = 4.']]},
'm4.10':{big:'Smart money choices start with knowing what comes in and goes out: some costs stay the same, some change, and profit is what is left after costs.',
  draw:['Draw two columns: fixed expenses (the same every month, like rent) and variable expenses (they change, like groceries). Put 3 things in each.','Draw a lemonade stand: sold $30, cups and lemons cost $12. Profit = 30 − 12 = $18.','Draw three jars: spend, save, share. Split a $10 allowance: $5, $3, $2.','Draw a piggy bank and a bank building. Write one plus for each: a bank keeps money safe and can pay interest.','Ask: saving $2 a week, how much is saved after 6 weeks? ($12)'],
  like:'Profit is like the slice of pizza left for you after everyone who helped make it got their share.',
  miss:[['Thinks profit is all the money taken in ($30).','Ask "what did the cups and lemons cost?" Profit is what is left after costs.'],['Mixes up fixed and variable expenses.','Ask "is it the same every month?" Same = fixed.']],
  ask:[['A stand sells $40 of cookies and spends $15 on supplies. What is the profit?','$25.'],['Is a monthly phone plan that costs the same each month fixed or variable?','Fixed.'],['Why might you keep savings in a bank instead of a piggy bank?','It is safer and can earn interest.']],
  next:'5th grade adds taxes, income and simple budgets; 6th grade covers credit and checking accounts.',
  ws:[['A lemonade stand sells $30 of lemonade. Cups and lemons cost $12. What is the profit?','$18','$42','$30','$12','Profit = money taken in − costs = 30 − 12.'],
    ['Which is a fixed expense?','Rent that is the same every month','Groceries','Gas for the car','Movie tickets','A fixed expense stays the same each month.'],
    ['Which is a variable expense?','The grocery bill','Monthly rent','A car payment that never changes','A yearly membership fee','Grocery costs change from week to week.'],
    ['One good reason to keep money in a bank is...','It keeps money safe and can earn interest','It makes money disappear','It costs nothing to spend','It turns savings into toys','Banks keep deposits safe and pay interest on savings.'],
    ['A $10 allowance: $5 to spend and $3 to save. How much is left to share?','$2','$8','$5','$3','10 − 5 − 3 = 2.'],
    ['A bake sale makes $55 and spends $20 on supplies. What is the profit?','$35','$75','$45','$20','55 − 20 = 35.'],
    ['Which is the safest place to keep $200 of savings?','A savings account at a bank','A shoebox under the bed','A coat pocket','The back seat of a car','A bank keeps money safe and can pay interest.'],
    ['A family pays the same $60 for internet every month and a different amount for food each week. Which is variable?','Food','Internet','Both are fixed','Neither changes','The food bill changes; the internet bill stays the same.'],
    ['What does a bank pay you for keeping savings there?','Interest','A fee','A fine','Taxes','Interest is money the bank pays on savings.']]},
'r4.9a':{big:'Each kind of text has its own signs: a myth explains nature, a fable teaches a lesson with animals, a poem uses images and sound, and a play is told through dialogue and stage directions.',
  draw:['Draw four boxes: myth, fable, tall tale, legend. Write one sign in each: explains nature; animals and a lesson; huge exaggeration; a hero from history, stretched.','Copy two lines of a poem. Circle a simile (like or as) and underline a metaphor (says one thing IS another).','Write "The wind whispered" and label it personification: a thing acting like a person.','Write a line of a play: NAME: (stage direction) words. Circle the stage direction.','Ask which box a story about why the Moon changes shape belongs in.'],
  like:'Kinds of text are like kinds of sports: you know which one it is by its rules and its gear.',
  miss:[['Mixes up a simile and a metaphor.','Ask "does it use like or as?" If yes, it is a simile.'],['Reads stage directions out loud as lines.','Ask "does the character say this, or do it?"']],
  ask:[['What is the difference between a myth and a fable?','A myth explains something in nature; a fable teaches a lesson, often with animals.'],['Is "her smile was sunshine" a simile or a metaphor?','A metaphor: no like or as.'],['What are stage directions for?','They tell actors what to do and how to say lines.']],
  next:'Middle school reading compares poems, plays and myths, and asks why an author picked each form.',
  ws:[['A story explains why the Sun crosses the sky with a god driving a chariot. What kind of story is it?','A myth','A fable','A news article','A tall tale','Myths often explain things in nature.'],
    ['Which is a simile?','The snow was as soft as a pillow','The snow was a pillow','The snow fell all night','Snow is cold','A simile compares with like or as.'],
    ['Which is personification?','The wind whispered through the trees','The wind was cold','The wind blew at 10 miles per hour','The trees were tall','Whispering is something people do, so the wind acts like a person.'],
    ['In a play, what are words in parentheses usually?','Stage directions','Dialogue','The title','The theme','Stage directions tell actors what to do.'],
    ['A short story with talking animals ends with "Slow and steady wins the race." What kind of story is it?','A fable','A myth','A biography','A poem','A fable teaches a lesson, often with animals.'],
    ['A cowboy lassoes a tornado and rides it across Texas. What kind of story is it?','A tall tale','A fable','A science article','A biography','Tall tales use huge exaggeration.']]},
'r4.10':{big:'Authors write for a reason (to inform, to persuade or to entertain) and choose words, structure and features like headings and photos to reach that goal.',
  draw:['Write three words across the page: inform, persuade, entertain. Under each, draw one example: a science article, an ad, a funny story.','Draw a page with a heading, a photo with a caption, and a bold word. Label what each one does.','Write one sentence from first person (I, we) and one from third person (he, she, they).','Write "fact: can be proved" and "opinion: what someone thinks" with one example each.','Ask: why did the author include a photo? Write the answer as "to help readers see..."'],
  like:'An author is like a builder: first decide what the house is for, then pick the tools and the shape.',
  miss:[['Says the purpose is "to tell a story" for every text.','Ask "is the author trying to teach me, change my mind, or make me laugh?"'],['Mixes up facts and opinions.','Ask "could you check it in a book or measure it?" If yes, it is a fact.']],
  ask:[['Why might an author add a map to an article about hurricanes?','To help readers see where the storms hit.'],['Is "Pizza is the best food" a fact or an opinion?','An opinion.'],['What does a heading tell you?','What that part of the text is about.']],
  next:'Middle school asks how an author builds an argument and how word choice shapes the reader\'s view.',
  ws:[['An article explains how lightning forms. What is the author\'s purpose?','To inform','To persuade','To entertain','To sell something','It teaches facts about lightning.'],
    ['An ad says, "Buy Sparkle toothpaste today!" What is the purpose?','To persuade','To inform about history','To entertain with a story','To give directions to a park','It tries to get you to buy something.'],
    ['Which sentence is an opinion?','Summer is the best season','Summer starts in June','Texas summers are often hot','Days are longer in summer','"Best" is what someone thinks; it cannot be proved.'],
    ['Which sentence is told from first person?','I grabbed my flashlight and ran outside','He grabbed his flashlight','She ran outside','They watched the storm','First person uses I or we.'],
    ['What does a caption under a photo do?','It explains what the photo shows','It lists the chapters','It gives the page number','It tells the author\'s age','A caption tells what the picture is about.'],
    ['A funny story about a dog who learns to surf is written mainly to...','Entertain','Persuade','Inform about weather','Give steps for a recipe','Its main job is to amuse the reader.']]},
's4.11':{big:'Natural resources are things from nature that people use; renewable ones can be replaced in a human lifetime, nonrenewable ones (like oil, coal and natural gas) take millions of years to form, so we conserve, reuse and recycle.',
  draw:['Draw two columns: renewable (sun, wind, water, trees) and nonrenewable (oil, coal, natural gas). Put a picture in each.','Under each, write one advantage and one disadvantage: wind is clean but does not always blow; oil is easy to use but runs out and pollutes.','Draw a sponge next to a brick: oil and natural gas are stored in rocks with tiny holes (porous), like the sponge.','Draw three arrows in a circle: reduce, reuse, recycle.','Write one way the family saves energy at home tonight.'],
  like:'Nonrenewable resources are like a jar of cookies nobody refills; renewable ones are like apples on a tree that grows more each year.',
  miss:[['Thinks oil is renewable because people keep pumping it.','Ask "how long does it take to form?" Millions of years, so it is nonrenewable.'],['Thinks recycling and conserving are the same thing.','Conserving is using less; recycling turns used things into new things.']],
  ask:[['Is wind renewable or nonrenewable? Why?','Renewable: it does not run out.'],['Where are oil and natural gas stored underground?','In rock with tiny holes and spaces (porous rock).'],['What is one way to conserve electricity?','Turn off lights, unplug things, or use less.']],
  next:'Energy and Earth science in middle school weigh the costs and benefits of each energy source.',
  ws:[['Which resource is renewable?','Sunlight','Coal','Oil','Natural gas','Sunlight will not run out in a human lifetime.'],
    ['Which resource is nonrenewable?','Natural gas','Wind','Water','Trees','Natural gas takes millions of years to form.'],
    ['What is one disadvantage of wind power?','The wind does not always blow','It makes smoke','It runs out forever','It is dug from mines','Wind turbines make power only when the wind blows.'],
    ['Oil and natural gas are found in rock that...','Has tiny holes and spaces, like a sponge','Is made of solid metal','Floats on water','Is always on the surface','Porous rock can hold oil, gas and water.'],
    ['Which is an example of conserving a resource?','Turning off the lights when you leave a room','Leaving the water running','Throwing cans in the trash','Driving when you could walk','Conserving means using less.'],
    ['Turning old plastic bottles into a park bench is called...','Recycling','Burning','Mining','Polluting','Recycling makes used materials into new things.'],
    ['Why is burning coal a problem for the environment?','It pollutes the air','It makes too much wind','It grows new trees','It cleans the water','Burning coal releases smoke and gases into the air.']]}

};
})();

(function(){
const t=(id,x,y,s,z,f,o)=>Object.assign({k:'t',id,x,y,t:s,z:z||34,f:f||'ink'},o||{});
const r=(id,x,y,w,h,f,o)=>Object.assign({k:'r',id,x,y,w,h,f},o||{});
const c=(id,x,y,rr,f,o)=>Object.assign({k:'c',id,x,y,r:rr,f},o||{});
const u=(id,use,x,y,sc,f,o)=>Object.assign({k:'u',id,use,x,y,sc:sc||1,f},o||{});
const l=(id,x1,y1,x2,y2,s,o)=>Object.assign({k:'l',id,x1,y1,x2,y2,s:s||'ink'},o||{});
const p=(id,d,s,o)=>Object.assign({k:'p',id,d,s},o||{});
const g=(id,x,y,kids)=>({k:'g',id,x,y,kids});
const seq=(verb,ids,step,start,arg)=>ids.map((id,i)=>`${verb} ${id}${arg?' '+arg(i):''} @${((start||0)+i*step).toFixed(2)}`).join('; ');
const ids=(pre,n,from)=>Array.from({length:n},(_,i)=>pre+((from||0)+i));
const DDX=140,DTK=k=>[560+140*(k%2),260+150*Math.floor(k/2)],DTKD=k=>[DTK(k)[0]-(430+140*k),DTK(k)[1]-330];
const crowd=pts=>[pts.map(([x,y])=>`M${x-9} ${y} a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0`).join(' '),pts.map(([x,y])=>`M${x-12} ${y+32} v-12 a12 12 0 0 1 24 0 v12z`).join(' ')];
const TXM=window.HQ_TX_MAP||null,K=36,OX=150,OY=40;
const txd=poly=>poly.map(([lo,la],i)=>(i?'L':'M')+((lo+106.8)*K+OX).toFixed(0)+' '+((36.7-la)*K+OY).toFixed(0)).join(' ')+'Z';
const txp=(lo,la)=>[Math.round((lo+106.8)*K+OX),Math.round((36.7-la)*K+OY)];
const TXO=TXM?txd(TXM.outline):'M300 60 L420 60 L420 140 L560 170 L600 260 L560 360 L470 460 L380 380 L300 300 L200 250 Z';
const REG=k=>TXM&&TXM.regions[k]?txd(TXM.regions[k].poly):TXO;
const umb=(x0,x1,y,h,n,ox,oy)=>{ox=ox||0;oy=oy||0;const w=(x1-x0)/n;let d=`M${x0+ox} ${y+oy} A${(x1-x0)/2} ${h} 0 0 1 ${x1+ox} ${y+oy}`;for(let i=0;i<n;i++){const a=x1-i*w;d+=` Q${a-w/2+ox} ${y+oy-h*.14} ${a-w+ox} ${y+oy}`}return d+'Z'};
const UDET=[['d0','The river rose 20 feet.'],['d1','Roads were closed.'],['d2','Neighbors rescued families by boat.']],UWRAP=['The river rose\n20 feet.','Roads were\nclosed.','Neighbors rescued\nfamilies by boat.'];
const GCLUE=[['g0','lines',175,160],['g1','stanzas',175,90],['g2','cast',480,230],['g3','dialogue',480,160],['g4','stage directions',480,90],['g5','explains nature',785,160],['g6','a lesson',785,90]];
const MPH=i=>[292+(i%4)*125,120+(i<4?0:195)];
const IRV=[['run','ran'],['catch','caught'],['bring','brought'],['see','saw'],['swim','swam'],['begin','began']];
const PBIN=()=>[r('ba',60,320,250,180,'bg2',{s:'a2',sw:4}),t('bat',185,358,'INFORM',32,'a2'),t('bad',185,488,'teach facts',22,'ink'),
  r('bb',355,320,250,180,'bg2',{s:'a3',sw:4}),t('bbt',480,358,'PERSUADE',32,'a3'),t('bbd',480,488,'make you think or act',22,'ink',{pt:'make you\nthink or act'}),
  r('bc',650,320,250,180,'bg2',{s:'acc',sw:4}),t('bct',775,358,'ENTERTAIN',32,'acc'),t('bcd',775,488,'a story to enjoy',22,'ink',{pt:'a story\nto enjoy'})];
const PSIGN=()=>[g('ia',185,420,[c('iac',0,0,24,null,{s:'a2',sw:4}),t('iat',0,11,'i',30,'a2')]),g('ib',480,420,[p('ibm','M-22 -10 L14 -24 V24 L-22 10Z',null,{f:'a3'}),r('ibh',-32,-10,12,20,'a3',{rx:3})]),u('ic','star',775,420,.8,'acc')];
const PBD={a:[180,-155],b:[115,-155],c:[-295,18]},PBC={a:[365,250],b:[595,250],c:[480,423]};
const PBPH=(sub,dy)=>['a','b','c'].flatMap(k=>{const [x,y]=PBD[k];return[[x,y,'b'+k,.9],[x,y+2,'b'+k+'t'],[x,y-33,'b'+k+'d'],[x,y+(dy==null?-15:dy),sub(k)]]});
const PBD2={a:[160,-180],b:[135,-180],c:[-295,10]},PBC2={a:[345,248],b:[615,248],c:[480,438]};
const PBPH2=()=>['a','b','c'].flatMap((k,i)=>{const [x,y]=PBD2[k];return[[x,y,'b'+k+' b'+k+'t'],[x,y-32,'b'+k+'d'],[x,y-16,'y'+(i+1)]]});
const PCARD=[['x1','Tornado winds can top 200 miles per hour.'],['x2','Every family SHOULD practice a tornado drill!'],['x3','Rex the beagle barked at the green sky.']];

window.HQ_VIDEO_THEME={name:'storm',bg:'radar',kicker:'Storm School video',
  col:{bg:'#07121c',bg2:'#10273a',panel:'#0f1d29',panel2:'#1b3043',ink:'#eef4fb',dim:'#9fb6c9',acc:'#ffc83d',a2:'#35c2b4',a3:'#ff8a4c',good:'#5fd17a',bad:'#ff6b6b',line:'#2c4760',grid:'#143049'}};

window.HQ_VIDEOS=[
{id:'sv-divide',teks:'m4.4e',sub:'math',title:'Sharing storm supplies',
 sum:'Long division as loading sandbags onto trucks, with the leftovers staying in the depot.',
 next:'Next in class: word problems, where you decide what the leftover means.',
 scenes:[
  {title:'The job',els:[r('dep',40,180,260,220,'bg2',{s:'line',sw:4}),t('depL',170,225,'DEPOT',30,'dim'),t('q',170,320,'87 sandbags',38,'acc'),
    u('t1',  'truck',420,300,1),u('t2','truck',560,300,1),u('t3','truck',700,300,1),u('t4','truck',840,300,1),t('eq',630,170,'87 ÷ 4 = ?',64,'acc')],
   beats:[{say:'A storm is coming, and the depot has 87 sandbags. Four trucks each need the same number.',do:'pulse eq .05 2.6 @2.0 ~*; pulse q .06 2.2 @2.0 ~*; '+'in dep; in depL; in q @.3; '+seq('pop',['t1','t2','t3','t4'],.3,.6)},
          {say:'Sharing a total into equal groups is dividing. So we ask: what is 87 divided by 4?',do:'float t1 4 2.1 @1.8 ~*; float t3 4 2.5 @1.8 ~*; pulse eq .05 2.6 @1.8 ~*; '+'pop eq; hl eq @1'+'; pulse eq .03 2.6 @1.8 ~*'}]},
  {title:'Tens first',els:[r('dep',30,150,300,290,'bg2',{s:'line',sw:4}),t('depL',180,190,'DEPOT',28,'dim'),
    ...ids('b',8).map((id,i)=>u(id,'bundle',62+i*34,280,.62,null,{pm:[[DTK(i%4)[0]-14+Math.floor(i/4)*22-DDX,DTK(i%4)[1]-68]]})),...ids('o',7).map((id,i)=>u(id,'crate',64+i*36,390,.6)),
    u('t1','truck',430,330,.95),u('t2','truck',570,330,.95),u('t3','truck',710,330,.95),u('t4','truck',850,330,.95),
    t('lab',180,480,'8 tens + 7 ones',34,'acc'),t('step',640,140,'8 tens ÷ 4 trucks = 2 tens each',34,'acc',{pt:'8 tens ÷ 4 trucks\n= 2 tens each'}),t('chk',640,450,'2 × 4 = 8 tens used, 8 − 8 = 0 left',30,'a2',{pt:'2 × 4 = 8 tens used,\n8 − 8 = 0 left'})],
   ph:[[DDX,0,'dep depL lab '+ids('b',8).join(' ')+' '+ids('o',7).join(' ')],...[0,1,2,3].map(k=>[...DTKD(k),'t'+(k+1)]),[-175,-62,'step'],[-30,22,'chk']],
   beats:[{say:'Sandbags come in bundles of ten. 87 is 8 tens and 7 ones.',do:'in lab @.4; '+seq('hl',ids('b',8),.12,0)},
          {say:'Divide the tens first. Hand them out one round at a time.',do:'in step; '+ids('b',8).map((id,i)=>`move ${id} ${416+(i%4)*140+Math.floor(i/4)*22} 262 @${(i*.32).toFixed(2)} ~.7`).join('; '),min:4},
          {say:'Each truck gets 2 tens. Multiply to see what we used: 2 times 4 is 8 tens, so 0 tens are left.',do:'pulse step .05 2.4 @0.8 ~*; float t1 3 2.2 @0.8 ~*; float t3 3 2.6 @0.8 ~*; '+'in chk; hl step'+'; pulse step .03 2.6 @0.8 ~*'}]},
  {title:'Then the ones',els:[r('dep',30,150,300,290,'bg2',{s:'line',sw:4}),t('depL',180,190,'DEPOT',28,'dim'),
    ...ids('o',7).map((id,i)=>u(id,'crate',64+i*36,390,.6,null,i<4?{pm:[[DTK(i)[0]+30-DDX,DTK(i)[1]-68]]}:{})),
    ...[0,1,2,3].flatMap(k=>[u('tk'+k,'truck',430+k*140,330,.95),u('ba'+k,'bundle',416+k*140,262,.62),u('bb'+k,'bundle',438+k*140,262,.62)]),
    t('step',640,140,'Bring down 7 ones: 7 ÷ 4 = 1 each',34,'acc',{pt:'Bring down 7 ones:\n7 ÷ 4 = 1 each'}),t('rem',180,300,'3 left over',38,'a3'),t('ea',640,450,'Each truck: 2 tens + 1 = 21',34,'a2',{pt:'Each truck:\n2 tens + 1 = 21'})],
   ph:[[DDX,0,'dep depL rem '+ids('o',7).join(' ')],...[0,1,2,3].map(k=>[...DTKD(k),'tk'+k+' ba'+k+' bb'+k]),[-175,-62,'step'],[-10,22,'ea']],
   beats:[{say:'Now bring down the 7 ones. 7 shared by 4 trucks is 1 each, with some left over.',do:'pulse step .05 2.4 @2.2 ~*; float tk1 3 2.2 @2.2 ~*; float tk2 3 2.6 @2.2 ~*; '+'in step; '+[0,1,2,3].map(i=>`move o${i} ${460+i*140} 262 @${(.5+i*.35).toFixed(2)} ~.7`).join('; ')},
          {say:'Four ones went out, and 7 minus 4 leaves 3 sandbags in the depot. That is the remainder.',do:'pulse step .05 2.4 @0.0 ~*; float tk1 3 2.2 @0.0 ~*; float tk2 3 2.6 @0.0 ~*; '+'hl o4; hl o5 @.15; hl o6 @.3; in rem @.5'},
          {say:'Every truck holds 2 tens and 1 more. That is 21 sandbags each.',do:'in ea; hl tk0; hl tk1 @.15; hl tk2 @.3; hl tk3 @.45'+'; float tk3 4 2.6 @1.3 ~*'}]},
  {title:'Write it as long division',els:[
    t('q1',470,130,'21 R3',56,'acc',{a:'s'}),p('br','M440 160 L440 230 M440 160 L620 160','ink',{sw:5}),t('dv',390,215,'4',56),t('dd',470,215,'87',56,'ink',{a:'s'}),
    t('s1',455,280,'− 8',50,'a3',{a:'s'}),l('u1',450,295,560,295,'ink',{sw:4}),t('s2',470,350,'07',50,'ink',{a:'s'}),t('s3',470,410,'− 4',50,'a3',{a:'s'}),l('u2',465,425,560,425,'ink',{sw:4}),t('s4',500,480,'3',50,'acc',{a:'s'}),
    t('k1',800,190,'Divide',34,'acc'),t('k2',800,250,'Multiply',34,'acc'),t('k3',800,310,'Subtract',34,'acc'),t('k4',800,370,'Bring down',34,'acc')],
   beats:[{say:'Here is the same story written as long division. Four steps repeat: divide, multiply, subtract, bring down.',do:'in dv; in dd; draw br; '+seq('in',['k1','k2','k3','k4'],.5,1)},
          {say:'8 tens divided by 4 is 2. 2 times 4 is 8. 8 minus 8 is 0. Bring down the 7.',do:'pulse q1 .06 2.2 @3.4 ~*; pulse k4 .06 2.6 @3.4 ~*; '+'in q1 ~.4; in s1 @1; draw u1 @1.4; in s2 @2.4; hl k1; hl k2 @1; hl k3 @1.8; hl k4 @2.6'},
          {say:'7 divided by 4 is 1. 1 times 4 is 4. 7 minus 4 leaves 3, the remainder. So the answer is 21 remainder 3.',do:'pulse q1 .06 2.2 @0.0 ~*; pulse k4 .06 2.6 @0.0 ~*; '+'in s3 @1; draw u2 @1.5; in s4 @2.5; hl q1 @3.5'+'; pulse q1 .03 2.6 @4.3 ~*'}]},
  {title:'Check it backward',els:[t('a',480,150,'21 × 4 = 84',60,'acc'),t('b',480,250,'84 + 3 = 87  ✓',60,'good'),u('tr','truck',480,400,1.3),t('nx',480,500,'Up next: word problems',30,'dim')],
   beats:[{say:'Check by working backward. 21 times 4 is 84.',do:'pop a @.3; hl a @1.4'},
          {say:'Add the 3 left over and you get 87, right where we started. It checks out.',do:'pulse b .05 2.4 @0.5 ~*; pulse a .04 2.9 @0.5 ~*; '+'pop b'},
          {say:'Next in class, you will use this in word problems and decide what to do with the leftovers.',do:'pop tr; by tr 140 0 @.6 ~1.2; in nx @1'+'; float tr 4 2.6 @1.8 ~*'}]}],
 check:[{q:'94 sandbags are shared by 4 trucks. How many are left in the depot?',c:['2','1','23','4'],why:'Each truck gets 23. 23 × 4 = 92, and 94 − 92 = 2 left over.'},
        {q:'In long division, what do you do right after you multiply?',c:['Subtract','Bring down','Divide again','Add'],why:'The steps go divide, multiply, subtract, bring down.'}]},

{id:'sv-wordprob',teks:'m4.4h',sub:'math',title:'Multiply or divide? Draw the bar',st:'Multiply or divide?',
 sum:'A bar model shows when to multiply and when to divide, and what to do with a leftover.',
 next:'Next: bar models help with fractions and two-step problems too.',
 scenes:[
  {title:'Read the question first',els:[r('h27',54,50,44,38,'rgba(255,138,76,.45)',{rx:8}),r('h6',284,94,26,38,'rgba(255,138,76,.45)',{rx:8}),
    t('l1',60,78,'27 storm spotters need a ride.',30,'ink',{a:'s'}),t('l2',60,122,'Each van holds 6 people.',30,'ink',{a:'s'}),t('l3',60,166,'How many vans do they need?',30,'acc',{a:'s'}),
    l('ul',60,180,490,180,'acc',{sw:5}),
    ...(()=>{const [hd,bd]=crowd([[90,300],[134,300],[178,300],[222,300],[266,300],[310,300],[354,300],[90,362],[134,362],[178,362],[222,362],[266,362],[310,362],[354,362],[90,424],[134,424],[178,424],[222,424],[266,424],[310,424],[354,424]]);return[p('ch',hd,null,{f:'#d8a77f'}),p('cb',bd,null,{f:'a3'})]})(),
    g('van',720,330,[r('vb',-150,-60,300,110,'a2',{rx:22}),...[0,1,2,3,4,5].map(i=>r('st'+i,-132+i*44,-46,38,40,'bg2',{rx:6})),c('vw1',-90,52,22,'#111',{s:'ink',sw:4}),c('vw2',90,52,22,'#111',{s:'ink',sw:4})]),
    ...[0,1,2,3,4,5].map(i=>u('q'+i,'person',398+(i%2)*44,320+Math.floor(i/2)*62,.75,'a3')),t('cnt',250,520,'{n} spotters',30,'a3',{n0:0}),
    t('vl',720,450,'1 van = 6 seats',30,'a2'),t('tip',720,520,'Question first, then the numbers',26,'acc')],
   beats:[{say:'A word problem is a story. Before any math, read the question at the end first.',do:'float cb 4 2.4 @4.2 ~*; float ch 4 2.8 @4.2 ~*; '+'in l1; in l2 @.3; in l3 @.6; draw ul @1.4 ~.8; in ch @2.2; in cb @2.2; '+seq('pop',ids('q',6),.12,2.4)+'; count cnt 0 27 @2.4 ~1.6; in cnt @2.2'},
          {say:'It asks how many vans they need. Now circle the numbers that matter: 27 spotters and 6 in each van.',do:'float cb 4 2.4 @0.0 ~*; float ch 4 2.8 @0.0 ~*; '+'in h27 @1.6 ~.3; hl cnt @1.8; pop van @2.6; in h6 @3.2 ~.3; in vl @3.4; '+[0,1,2,3,4,5].map(i=>`move q${i} ${607+i*44} 312 @${(3.6+i*.25).toFixed(2)} ~.9; grow q${i} .9 @${(3.6+i*.25).toFixed(2)} ~.9`).join('; ')+'; in tip @5.6; '+ids('q',6).map((x,i)=>`float ${x} 3 .8 @${(5.2+i*.13).toFixed(2)} ~*`).join('; ')+'; pulse cnt .04 2.4 @5.6 ~*',min:8}]},
  {title:'Draw a bar',els:[p('bar','M120 200 H840 V290 H120 Z','ink',{sw:5}),t('tot',480,170,'27 spotters',38,'acc'),
    ...[1,2,3,4].map(i=>l('d'+i,120+i*160,200,120+i*160,290,'ink',{sw:4})),...[0,1,2,3].map(i=>t('s'+i,200+i*160,258,'6',40,'a2')),t('s4',800,258,'3',40,'a3'),
    t('r1',480,380,'Know the total and the group size?  →  divide',32,'acc'),t('r2',480,440,'Know the groups and want the total?  →  multiply',32,'a2')],
   beats:[{say:'Draw one long bar for the total: 27 spotters.',do:'draw bar ~1.2; in tot @.6'},
          {say:'Cut it into boxes of 6. Each box is one van.',do:'float s4 8 1.3 @2.4 ~*; pulse tot .08 1.6 @2.6 ~*; '+seq('draw',['d1','d2','d3','d4'],.45,0)+'; '+seq('in',['s0','s1','s2','s3'],.45,.2)+'; in s4 @2.2'},
          {say:'When you know the total and the size of each group, you divide. If you knew the groups and wanted the total, you would multiply.',do:'hl s0 @.4; hl s1 @.9; hl s2 @1.4; hl s3 @1.9; hl s4 @2.6; float s4 8 1.3 @3.4 ~*; float tot 4 2 @4 ~*; '+'pulse r1 .05 2.2 @3.0 ~*; '+'in r1; in r2 @2.5'+'; pulse r2 .03 2.6 @3.0 ~*'}]},
  {title:'Solve it',els:[t('eq',480,110,'27 ÷ 6 = 4 R3',56,'acc'),...[0,1,2,3].map(i=>u('v'+i,'truck',140+i*170,260,.9)),u('v4','truck',820,260,.9,'a3'),
    ...[0,1,2].map(i=>u('pp'+i,'person',760+i*36,400,.8,'a3')),t('ans',480,500,'Answer: 5 vans',44,'good'),t('why',300,400,'3 people are left!',34,'a3')],
   beats:[{say:'27 divided by 6 is 4, with 3 left over. That fills four vans.',do:'in eq; '+seq('pop',['v0','v1','v2','v3'],.3,.6)},
          {say:'But the remainder is 3 real people. They cannot stay behind in a storm!',do:seq('pop',['pp0','pp1','pp2'],.25,0)+'; in why @.8'},
          {say:'So they need one more van. The answer is 5 vans, even though the last van is not full.',do:'pulse eq .05 2.4 @2.5 ~*; float v0 4 2 @2.5 ~*; float v1 4 2.4 @2.5 ~*; '+'pop v4; '+[0,1,2].map(i=>`move pp${i} ${790+i*20} 250 @${(.8+i*.2).toFixed(1)}`).join('; ')+'; out why @.8; pop ans @2'+'; pulse ans .03 2.6 @2.5 ~*'}]},
  {title:'The leftover decides',els:[r('cA',80,130,380,250,'bg2',{s:'a3',sw:4}),t('a1',270,190,'Add one more',36,'a3'),t('a2',270,250,'27 people, vans of 6',28),t('a3',270,300,'→ 5 vans',36,'good'),
    r('cB',500,130,380,250,'bg2',{s:'a2',sw:4}),t('b1',690,190,'Drop it',36,'a2'),t('b2',690,250,'30 cookies, boxes of 8',28),t('b3',690,300,'→ 3 full boxes',36,'good'),
    ...[0,1,2,3,4].map(i=>u('mv'+i,'truck',150+i*62,350,.42,i===4?'good':null)),...[0,1,2].map(i=>u('bx'+i,'crate',570+i*52,350,.9,'acc')),...[0,1,2,3,4,5].map(i=>c('ck'+i,740+(i%3)*24,340+Math.floor(i/3)*22,9,'#c98a4a')),
    t('q',480,460,'Does my answer make sense in the story?',36,'acc')],
   beats:[{say:'A remainder always needs a decision. Sometimes you add one more, like the vans.',do:'in cA; in a1; in a2 @.4; in a3 @1; '+seq('pop',ids('mv',5),.3,1.2)+'; hl mv4 @2.8'},
          {say:'Sometimes you drop it. 30 cookies in boxes of 8 makes 3 full boxes, with 6 cookies left out.',do:'in cB; in b1; in b2 @.4; in b3 @1.2; '+seq('pop',ids('bx',3),.3,1.4)+'; '+seq('pop',ids('ck',6),.12,2.4)+'; '+ids('ck',6).map((x,i)=>`by ${x} 30 30 @${(3.6+i*.08).toFixed(2)} ~.6; out ${x} @${(3.8+i*.08).toFixed(2)} ~.4`).join('; '),min:5},
          {say:'Always ask: does my answer make sense in the story? Next, bar models help with fractions and two-step problems too.',do:'pulse q .05 2.6 @2.0 ~*; pulse b3 .06 2 @2.0 ~*; '+'pop q; hl q @1.2'+'; pulse q .03 2.6 @2.0 ~*'}]}],
 check:[{q:'You know the total and how many go in each group. Which do you do?',c:['Divide','Multiply','Add','Subtract'],why:'Splitting a total into equal groups is division.'},
        {q:'31 riders need vans that hold 7. How many vans do they need?',c:['5','4','3','6'],why:'31 ÷ 7 = 4 R3. The 3 extra riders need one more van, so 5.'}]},

{id:'sv-fractions',teks:'m4.3',sub:'math',title:'Equal slices of rain',
 sum:'Fraction bars and rain gauges show what the top and bottom mean, equal fractions, and comparing.',
 next:'Next: adding fractions with the same bottom number, and fractions as decimals.',
 scenes:[
  {title:'Equal parts',els:[p('bar','M140 170 H820 V260 H140 Z','ink',{sw:5}),...[0,1,2].map(i=>r('f'+i,143+i*170,173,164,84,'a2',{rx:2})),
    ...[1,2,3].map(i=>l('d'+i,140+i*170,170,140+i*170,260,'ink',{sw:4})),t('top',480,380,'3',70,'acc'),l('fl',440,400,520,400,'ink',{sw:6}),t('bot',480,470,'4',70,'a2'),
    t('tl',590,380,'parts we have',28,'acc',{a:'s'}),t('bl',590,470,'equal parts in the whole',28,'a2',{a:'s'})],
   beats:[{say:'A fraction is equal parts of one whole. Here is one whole bar.',do:'draw bar ~1.2'},
          {say:'Cut it into 4 equal parts. The bottom number, 4, tells how many equal parts.',do:'pulse tl .05 2.2 @2.5 ~*; pulse bl .05 2.6 @2.5 ~*; '+seq('draw',['d1','d2','d3'],.4,0)+'; in bot @1.4; draw fl @1.4; in bl @1.8'},
          {say:'Fill 3 of them, and the top number is 3. That is three fourths.',do:'pulse tl .05 2.2 @0.0 ~*; pulse bl .05 2.6 @0.0 ~*; '+seq('in',['f0','f1','f2'],.4,0)+'; in top @1.4; in tl @1.8'+'; pulse tl .03 2.6 @2.3 ~*'}]},
  {title:'Same amount, more pieces',els:[p('bar','M140 150 H820 V240 H140 Z','ink',{sw:5}),r('fill',143,153,507,84,'a2',{rx:2}),
    ...[1,2,3].map(i=>l('d'+i,140+i*170,150,140+i*170,240,'ink',{sw:4})),...[0,1,2,3].map(i=>l('h'+i,225+i*170,150,225+i*170,240,'acc',{sw:4})),
    t('lab',480,330,'3/4',64,'acc',{ts:['3/4','6/8']}),t('eq',480,420,'3/4 = 6/8',56,'good'),t('tr',480,495,'× 2 on top and bottom: same amount',32,'a2')],
   beats:[{say:'Now cut every fourth in half. The pieces get smaller, and there are twice as many.',do:'pulse fill .04 2.2 @1.2 ~*; pulse tr .05 2.6 @1.2 ~*; '+'in lab; '+seq('draw',['h0','h1','h2','h3'],.4,.4)},
          {say:'The shaded part did not change size at all. Now it is 6 eighths. So 3 fourths equals 6 eighths.',do:'pulse fill .04 2.2 @0.0 ~*; pulse tr .05 2.6 @0.0 ~*; '+'hl fill; swap lab 1 @1.2; in eq @2.4'},
          {say:'That is the trick: multiply the top and the bottom by the same number, and the amount stays the same.',do:'pulse fill .04 2.2 @1.8 ~*; pulse tr .05 2.6 @1.8 ~*; '+'in tr; hl eq @1'+'; pulse eq .03 2.6 @1.8 ~*'}]},
  {title:'Which gauge caught more?',els:[r('ga',250,110,110,330,'bg2',{s:'ink',sw:4}),r('gb',600,110,110,330,'bg2',{s:'ink',sw:4}),
    r('wa',254,192,102,244,'a2',{rx:2}),r('wb',604,233,102,203,'a2',{rx:2}),
    ...[1,2,3,4,5,6,7].map(i=>l('ta'+i,250,110+i*41,290,110+i*41,'dim',{sw:3})),...[1,2,3,4,5,6,7].map(i=>l('tb'+i,600,110+i*41,640,110+i*41,'dim',{sw:3})),
    t('la',305,490,'A: 3/4 inch',36,'acc',{ts:['A: 3/4 inch','A: 6/8 inch']}),t('lb',655,490,'B: 5/8 inch',36,'acc'),t('win',480,80,'6/8 > 5/8, so A caught more',38,'good')],
   beats:[{say:'Gauge A caught three fourths of an inch of rain. Gauge B caught five eighths. Which caught more?',do:'pulse wa .05 2.2 @1.7 ~*; pulse wb .05 2.6 @1.7 ~*; '+'in wa @.3; in la @.3; in wb @1.2; in lb @1.2'},
          {say:'The bottoms are different, so make them match. Three fourths is the same as six eighths.',do:'pulse wa .05 2.2 @0.0 ~*; pulse wb .05 2.6 @0.0 ~*; '+'swap la 1 @.6; hl wa @1.2'},
          {say:'Now both are eighths, the same size pieces. 6 pieces is more than 5, so gauge A wins.',do:'pulse wa .05 2.2 @1.6 ~*; pulse wb .05 2.6 @1.6 ~*; '+'pop win; hl wa @.8'+'; pulse wa .03 2.6 @1.6 ~*'}]},
  {title:'A spot on the number line',els:[c('hd',120,262,14,'acc',{s:'ink',sw:3}),c('hd2',120,262,14,'good',{s:'ink',sw:3}),l('nl',120,280,840,280,'ink',{sw:5}),...Array.from({length:9},(_,i)=>l('k'+i,120+i*90,262,120+i*90,298,'ink',{sw:4})),
    t('z',120,350,'0',40),t('one',840,350,'1',40),c('dot',120,280,16,'acc'),t('dl',660,220,'6/8 = 3/4',40,'acc'),t('nx',480,470,'Next: adding fractions and decimals',32,'a2')],
   beats:[{say:'Fractions are numbers too. Each one has its own spot on the number line between 0 and 1.',do:'in hd2 @2.4 ~.3; loop hd2 540 0 2.4 @2.4 ~*; float hd2 -36 1.2 @2.4 ~*; '+'in hd @1.2 ~.3; loop hd 540 0 2.4 @1.2 ~*; float hd -36 1.2 @1.2 ~*; '+'draw nl; '+seq('in',ids('k',9),.12,.6)+'; in z; in one'},
          {say:'Hop six eighths from zero and you land right on three fourths.',do:'in hd2 ~.3; loop hd2 540 0 2.4 @1.2 ~*; float hd2 -36 1.2 @1.2 ~*; '+'in hd @0.0 ~.3; loop hd 540 0 2.4 @0.0 ~*; float hd -36 1.2 @0.0 ~*; '+'in dot; move dot 660 280 @.4 ~2.4; in dl @2.8'},
          {say:'Next you will add fractions with the same bottom number, and see fractions turn into decimals.',do:'in hd @0.5 ~.3; loop hd 540 0 2.4 @0.5 ~*; float hd -36 1.2 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'What does the bottom number of a fraction tell you?',c:['How many equal parts make the whole','How many parts are shaded','How big the whole is in inches','How many wholes there are'],why:'The bottom number is the number of equal parts in one whole.'},
        {q:'Which is more rain: 3/5 inch or 7/10 inch?',c:['7/10 inch','3/5 inch','They are the same','You cannot tell'],why:'Make the bottoms match: 3/5 = 6/10, and 7/10 is more than 6/10.'}]},

{id:'sv-decimals',teks:'m4.2e',sub:'math',title:'Tenths and hundredths on the radar',st:'Tenths and hundredths',
 sum:'A square cut into 10 strips and 100 tiny squares shows tenths, hundredths, and why 0.3 beats 0.25.',
 next:'Next: placing decimals on a number line and matching them to fractions.',
 scenes:[
  {title:'One whole, cut up',els:[p('box','M330 110 H630 V410 H330 Z','ink',{sw:5}),p('vl',Array.from({length:9},(_,i)=>`M${360+i*30} 110 V410`).join(' '),'ink',{sw:2}),
    p('hz',Array.from({length:9},(_,i)=>`M330 ${140+i*30} H630`).join(' '),'dim',{sw:1.5}),r('one',330,110,30,300,'a2',{rx:0}),c('sq',375,125,13,'acc'),
    t('a',650,200,'1 strip = 1 tenth',26,'a2',{a:'s'}),t('b',650,280,'1 square = 1 hundredth',26,'acc',{a:'s'}),t('w',480,470,'One whole',40)],
   beats:[{say:'This big square is one whole. Cut it into 10 equal strips, and each strip is one tenth.',do:'draw box ~1; in w; draw vl @1 ~1.4; in one @2.6; in a @2.8'},
          {say:'Cut every strip into 10 tiny squares, and you have 100 squares. Each one is one hundredth.',do:'draw hz ~1.4; pop sq @1.6; in b @1.8'+'; pulse b .03 2.6 @2.3 ~*'}]},
  {title:'Three tenths',els:[p('box','M200 110 H500 V410 H200 Z','ink',{sw:5}),...[0,1,2].map(i=>r('f'+i,200+i*30,110,30,300,'a2',{rx:0})),
    p('vl',Array.from({length:9},(_,i)=>`M${230+i*30} 110 V410`).join(' '),'ink',{sw:2}),p('hz',Array.from({length:9},(_,i)=>`M200 ${140+i*30} H500`).join(' '),'dim',{sw:1.5}),
    t('d',720,170,'0.3',72,'acc'),t('cnt',720,290,'{n} hundredths',40,'acc',{n0:0}),t('eq',720,400,'0.3 = 0.30',52,'good')],
   beats:[{say:'A rain gauge reads 0.3 inches. Read it as three tenths, and color 3 strips.',do:'pulse f0 .08 2 @2.2 ~*; '+'in d; '+seq('in',['f0','f1','f2'],.45,.6)},
          {say:'Now count the tiny squares: 30. So three tenths is the same amount as thirty hundredths. 0.3 equals 0.30.',do:'pulse f0 .08 2 @0.0 ~*; '+'in cnt; count cnt 0 30 @.4 ~1.8; pop eq @3'+'; pulse eq .03 2.6 @3.5 ~*'}]},
  {title:'0.3 or 0.25?',els:[p('bA','M120 120 H340 V340 H120 Z','ink',{sw:4}),r('fA',120,120,66,220,'a2',{rx:0}),p('bB','M560 120 H780 V340 H560 Z','ink',{sw:4}),r('fB',560,120,44,220,'a2',{rx:0}),r('fB2',604,230,22,110,'a2',{rx:0}),
    p('gA',Array.from({length:9},(_,i)=>`M${142+i*22} 120 V340 M120 ${142+i*22} H340`).join(' '),'dim',{sw:1.5}),p('gB',Array.from({length:9},(_,i)=>`M${582+i*22} 120 V340 M560 ${142+i*22} H780`).join(' '),'dim',{sw:1.5}),
    t('lA',230,395,'0.3 = 30 squares',34,'acc'),t('lB',670,395,'0.25 = 25 squares',34,'acc'),t('trap',480,80,'"25 is more than 3"?  No!',36,'bad'),t('win',480,480,'0.30 > 0.25',56,'good')],
   beats:[{say:'Another gauge reads 0.25. Some people think 25 is bigger than 3, so 0.25 must be more.',do:'in fB; in fB2; in lB @.5; pop trap @1.6'},
          {say:'Look at the squares. 0.3 fills 30 hundredths. 0.25 fills only 25.',do:'in fA; in lA @.5; hl fA @1.4; hl fB @2'},
          {say:'Line up the decimal points and add a zero. 0.30 is more than 0.25.',do:'out trap; pop win @.6'+'; pulse win .03 2.6 @1.1 ~*'}]},
  {title:'Money works the same way',els:[c('dol',190,260,80,'good'),t('dl',190,272,'$1',48,'bg'),...[0,1,2].map(i=>c('dm'+i,190,260,26,'dim')),...[0,1].map(i=>c('dn'+i,190,260,26,'dim')),
    ...[0,1,2,3,4].map(i=>c('pn'+i,190,260,18,'a3')),t('t1',800,225,'$0.30',40,'acc'),t('t2',860,410,'$0.25',40,'acc'),t('cap',480,480,'dime = 1 tenth of a dollar · penny = 1 hundredth',30,'a2'),t('nx',480,90,'Next: decimals on a number line',30,'dim')],
   beats:[{say:'Money works the same way. A dime is one tenth of a dollar, and a penny is one hundredth.',do:'pulse dol .06 2.2 @1.9 ~*; pulse cap .04 2.8 @1.9 ~*; '+'pop dol; in dl; in cap @1.4'},
          {say:'So 30 cents is 3 dimes, and 25 cents is 2 dimes and 5 pennies.',do:[0,1,2].map(i=>`pop dm${i} @${(i*.25).toFixed(2)} ~.2; move dm${i} ${420+i*60} 220 @${(i*.25+.15).toFixed(2)} ~.5`).join('; ')+'; in t1 @.9; '+[0,1].map(i=>`pop dn${i} @${(1.3+i*.25).toFixed(2)} ~.2; move dn${i} ${420+i*60} 330 @${(1.45+i*.25).toFixed(2)} ~.5`).join('; ')+'; '+[0,1,2,3,4].map(i=>`pop pn${i} @${(1.8+i*.18).toFixed(2)} ~.2; move pn${i} ${540+i*44} 330 @${(1.9+i*.18).toFixed(2)} ~.5`).join('; ')+'; in t2 @2.9'},
          {say:'Next you will place decimals on a number line and match them to fractions like three tenths.',do:'pulse dol .06 2.2 @0.5 ~*; pulse cap .04 2.8 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'Which is more: 0.4 or 0.35?',c:['0.4','0.35','They are equal','You cannot tell'],why:'0.4 = 0.40, which is 40 hundredths. 0.35 is only 35 hundredths.'},
        {q:'How many hundredths are in one tenth?',c:['10','100','1','5'],why:'Each tenth strip holds 10 tiny hundredth squares.'}]},

{id:'sv-central',teks:'r4.9d',sub:'read',title:'The umbrella test',
 sum:'The central idea is an umbrella that covers every detail; cause and effect make a chain.',
 next:'Next: tracing cause-and-effect chains through longer articles.',
 scenes:[
  {title:'Big idea and details',els:[g('art',480,112,[r('ab',-210,-58,420,116,'bg2',{s:'acc',sw:4}),t('ttl',0,-4,'When the River Rose',32,'acc'),t('sub',0,36,'a news article',26,'dim')]),
    ...UDET.map(([id,s],i)=>g(id,480,170,[r(id+'b',-290,-30,580,58,'bg2',{s:'line',sw:3}),t(id+'t',0,10,s,28)])),
    l('pr',140,250,140,430,'a2',{sw:5}),t('pf',130,470,'the proof',26,'a2'),t('ci',820,112,'central idea?',26,'acc'),t('mu',924,522,'A made-up flood story',24,'dim',{a:'e'})],
   beats:[{say:'Every nonfiction text has a central idea: what the whole text is mostly about.',do:'pop art; in ci @1; in mu @1; float ci 5 2.4 @1.4 ~*'},
          {say:'The details are the proof. Each one tells one small piece.',do:UDET.map(([id],i)=>`in ${id} @${(i*.6).toFixed(1)} ~.3; move ${id} 480 ${250+i*84} @${(i*.6).toFixed(1)} ~.8`).join('; ')+'; draw pr @2; in pf @2.2'},
          {say:'The river rose 20 feet. Roads were closed. Neighbors rescued families by boat.',do:'hl d0; hl d1 @1.4; hl d2 @2.6; pulse pr .05 2 @3.4 ~*'}]},
  {title:'The umbrella test',els:[...UDET.map(([id,s],i)=>g(id,200+i*280,430,[r(id+'b',-125,-44,250,88,'bg2',{s:'line',sw:3}),t(id+'t',0,-6,UWRAP[i],26)])),
    g('rain',0,0,[p('rl','M170 -60 V370 M200 -60 V370 M230 -60 V370 M730 -60 V370 M760 -60 V370 M790 -60 V370','a2',{sw:4,dash:'14 26'})]),
    g('ua',480,350,[p('uac',umb(-130,130,0,60,4),null,{f:'a3'}),p('uah','M0 0 V44 a8 8 0 0 1 -16 0','ink',{sw:4})]),
    g('ub',480,330,[p('ubc',umb(-420,420,0,170,8),null,{f:'a2'}),p('ubh','M0 0 V44 a10 10 0 0 1 -20 0','ink',{sw:5})]),
    p('uo',umb(-420,420,0,170,8,480,330),'dim',{sw:3}),
    t('a',480,90,'A: "Roads were closed."',30,'a3'),t('b',480,90,'B: "A flood changed the town fast, and people worked together."',26,'good'),
    t('tz',480,250,'too small: two details get wet',26,'a3'),t('ok',480,520,'covers every detail ✓',28,'good')],
   beats:[{say:'Here is the test. The central idea is an umbrella, and every detail must fit under it.',do:'float d0 4 2.2 @1.5 ~*; float d1 4 2.6 @1.5 ~*; float d2 4 3 @1.5 ~*; '+'draw uo ~1.4; '+seq('pop',['d0','d1','d2'],.3,.4)},
          {say:'Choice A says roads were closed. That is too small. It only covers one detail.',do:'out uo ~.4; in a; pop ua @.6; in rain @1.2; loop rl 0 40 .6 @1.2 ~*; hl d0 @2; hl d2 @2.4; in tz @2.4'},
          {say:'Choice B says a flood changed the town fast and people worked together. It covers every detail, so it is the central idea.',do:'out a ~.3; out ua ~.4; out tz ~.3; in b @.3; pop ub @1 ~1; out rain @1.6; in ok @2.2; '+seq('hl',['d0','d1','d2'],.4,2.4)+'; float ub 4 3 @3.6 ~*'}]},
  {title:'Look at the frame',els:[r('pg',300,60,360,420,'bg2',{s:'line',sw:3}),r('h',320,80,320,40,'acc',{o:.25}),r('p1',320,140,320,80,'a2',{o:.25}),r('m1',320,235,320,70,'line'),r('m2',320,315,320,70,'line'),r('p4',320,395,320,70,'a2',{o:.25}),
    t('lh',690,105,'title',30,'acc',{a:'s'}),t('l1',690,185,'first paragraph',30,'a2',{a:'s'}),t('lm',690,310,'the proof',30,'dim',{a:'s'}),t('l4',690,435,'last paragraph',30,'a2',{a:'s'}),
    g('mg',230,100,[c('mgc',0,0,34,null,{s:'acc',sw:7}),l('mgh',24,24,58,58,'acc',{sw:9})])],
   beats:[{say:'Authors often tell you the central idea in three places: the title, the first paragraph, and the last paragraph.',do:'pop mg; move mg 270 100 @.2 ~.6; hl h @.6; in lh @.6; move mg 270 180 @1.4 ~.8; hl p1 @1.8; in l1 @1.8; move mg 270 430 @2.8 ~1; hl p4 @3.6; in l4 @3.6'},
          {say:'The middle paragraphs are the proof.',do:'in lm; move mg 270 300 ~.8; hl m1 @.6; hl m2 @1; float mg 6 2 @1.4 ~*'}]},
  {title:'Cause and effect',els:[r('b1',40,200,250,120,'bg2',{s:'a3',sw:4}),t('t1',165,250,'Warm ocean',30),t('t1b',165,290,'water',30),r('b2',355,200,250,120,'bg2',{s:'a3',sw:4}),t('t2',480,250,'Hurricane',30),t('t2b',480,290,'grows',30),
    r('b3',670,200,250,120,'bg2',{s:'a3',sw:4}),t('t3',795,250,'Storm surge',30),t('t3b',795,290,'floods town',30),l('a1',292,260,350,260,'acc',{ar:1,sw:6}),l('a2',607,260,665,260,'acc',{ar:1,sw:6}),
    t('cz',165,170,'cause',28,'a2'),t('ef',795,170,'effect',28,'a2'),t('sig',480,420,'because · so · as a result · led to',34,'acc'),c('sp',165,360,12,'acc'),u('tw','tornado',480,140,.6,'a3')],
   beats:[{say:'Nonfiction also shows cause and effect. A cause is why something happened. An effect is what happened.',do:'pulse b1 .05 2.2 @2.2 ~*; pulse b3 .05 2.6 @2.2 ~*; '+'in b1; in t1; in t1b; in cz @.6; in b3 @1.6; in t3 @1.6; in t3b @1.6; in ef @2'},
          {say:'Effects can link into a chain. Warm water fed the hurricane, the hurricane grew, and its storm surge flooded the town.',do:'pulse b1 .05 2.2 @0.0 ~*; pulse b3 .05 2.6 @0.0 ~*; '+'pop sp; draw a1 @.6; move sp 480 360 @.6 ~1.4; in b2 @.8; in t2 @.8; in t2b @.8; pop tw @1.6; float tw 3 1.4 8 @2.2 ~*; draw a2 @2.6; move sp 795 360 @2.6 ~1.4; hl b3 @4'},
          {say:'Watch for signal words like because, so, and as a result. Next you will trace chains like this in longer articles.',do:'pop sig; pulse sig .04 2.4 @.6 ~*'}]}],
 check:[{q:'Details: the library flooded, volunteers saved books, the town raised money. Which is the central idea?',c:['A flood hurt the library and the town helped fix it','The library flooded','Books are made of paper','Money is useful'],why:'It is the umbrella: all three details fit under it.'},
        {q:'"Because the water was warm, the hurricane grew." What is the cause?',c:['The water was warm','The hurricane grew','The town flooded','The roads closed'],why:'"Because" points to the cause: warm water. The effect is the hurricane growing.'}]},

{id:'sv-tense',teks:'r4.11d',sub:'read',title:'The verb time machine',
 sum:'A truck drives along a timeline: time clues pick past, present or future, and irregular verbs change.',
 next:'Next: keeping a whole story in the same tense.',
 scenes:[
  {title:'A timeline for verbs',els:[l('tl',100,330,860,330,'ink',{sw:6,ar:1}),l('tb',100,330,100,330,'ink'),t('pa',200,400,'PAST',34,'a2'),t('pr',480,400,'NOW',34,'acc'),t('fu',760,400,'FUTURE',34,'a3'),
    t('y',200,450,'yesterday',28,'dim'),t('n',480,450,'today',28,'dim'),t('tm',760,450,'tomorrow',28,'dim'),u('tr',  'truck',480,290,1.1),t('h',480,140,'Tense tells WHEN',48,'acc')],
   beats:[{say:'A verb\'s tense tells when something happens. Picture a timeline: yesterday, today and tomorrow.',do:'draw tl; in h; in pa @.6; in pr @.8; in fu @1; in y @1.2; in n @1.2; in tm @1.2'},
          {say:'The time clue in the sentence decides where our truck parks.',do:'pop tr; hl tr @.8'+'; float tr 4 2.6 @1.6 ~*'}]},
  {title:'Back to the past',els:[l('tl',100,330,860,330,'ink',{sw:6,ar:1}),t('pa',200,400,'PAST',34,'a2'),t('pr',480,400,'NOW',34,'acc'),t('fu',760,400,'FUTURE',34,'a3'),u('tr','truck',480,290,1.1),
    t('s',480,110,'Yesterday the wind ____ the sign.  (blow)',36),r('hlb',116,76,206,54,'none',{s:'acc',sw:4}),t('rg',480,180,'jump → jumped    chase → chased',32,'a2'),t('bl',300,500,'blowed ✗',40,'bad'),t('bw',640,500,'blew ✓',40,'good')],
   beats:[{say:'Yesterday the wind blank the sign. The time clue is yesterday, so we drive back to the past.',do:'in s; in hlb @.6; move tr 200 290 @1.4 ~1.4'},
          {say:'Most verbs add e d for the past, like jump becomes jumped and chase becomes chased.',do:'float tr 4 2 @0.5 ~*; pulse rg .05 2.6 @0.5 ~*; '+'in rg'},
          {say:'But blow is irregular. Blowed sounds wrong. The past of blow is blew: yesterday the wind blew the sign.',do:'float tr 4 2 @0.0 ~*; pulse rg .05 2.6 @0.0 ~*; '+'in bl @.4; pop bw @1.6'+'; pulse bw .03 2.6 @2.1 ~*'}]},
  {title:'The irregular garage',stack:0,els:[u('gar','depot',480,300,2.2),t('gl',480,104,'IRREGULAR GARAGE',30,'acc'),t('gi',150,96,'now',28,'a2'),t('go',810,96,'past',28,'a3'),
    ...IRV.map(([a,b],i)=>t('a'+i,150,150+i*58,a,34,'ink')),...IRV.map(([a,b],i)=>t('b'+i,796,150+i*58,a+' → '+b,32,'acc')),
    g('bad',150,500,[r('badb',-110,-30,220,52,'bg2',{s:'bad',sw:3}),t('badt',0,8,'run + ed = runned?',24,'bad')]),t('no',480,505,'✗ never right',30,'bad')],
   beats:[{say:'Irregular verbs change their spelling in the past. You learn them like storm facts.',do:'pop gar; in gl @.2; in gi @.2; in go @.2; '+seq('in',ids('a',6),.1,.3)+'; '+IRV.map((_,i)=>`move a${i} 330 ${150+i*58} @${(1+i*1.2).toFixed(1)} ~.35; move a${i} 480 360 @${(1.35+i*1.2).toFixed(2)} ~.45; out a${i} @${(1.5+i*1.2).toFixed(1)} ~.25; pop b${i} @${(1.8+i*1.2).toFixed(1)}`).join('; '),min:8.8},
          {say:'Runned and catched are never right. Ran and caught are. If it sounds funny, say it out loud.',do:'pop bad; move bad 330 430 @.4 ~.8; loop bad 10 0 .14 @1.2 ~.7; in no @1.2; move bad 150 500 @2 ~.6; out bad @2.6 ~.3; hl b0 @2.4; hl b1 @2.8; pulse b1 .03 2.6 @3.6 ~*'}]},
  {title:'Now and later',els:[l('tl',100,330,860,330,'ink',{sw:6,ar:1}),t('pa',200,400,'PAST',34,'a2'),t('pr',480,400,'NOW',34,'acc'),t('fu',760,400,'FUTURE',34,'a3'),u('tr','truck',200,290,1.1),
    t('s1',480,110,'Tomorrow the storm will hit.',36,'a3'),t('s2',480,180,'Every day the radar spins.',36,'acc'),t('nx',480,490,'Next: keep a whole story in one tense',30,'dim')],
   beats:[{say:'Tomorrow the storm will hit. The clue is tomorrow, so we use will for the future.',do:'in s1; move tr 760 290 @1 ~1.6'},
          {say:'Every day the radar spins. That is present tense: it happens now, or again and again.',do:'in s2; move tr 480 290 @1 ~1.2'},
          {say:'Next you will use time clues to keep a whole story in the same tense.',do:'float tr 4 2 @0.5 ~*; pulse s1 .04 2.6 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'"Last night the wind ___ hard." Which verb fits?',c:['blew','blows','will blow','blowed'],why:'"Last night" is past, and the past of blow is blew. "Blowed" is never right.'},
        {q:'Which word is a time clue for the future?',c:['Tomorrow','Yesterday','Every day','Last week'],why:'Tomorrow has not happened yet, so it points to the future.'}]},

{id:'sv-genres',teks:'r4.9a',sub:'read',title:'Poems, plays and myths',
 sum:'How a poem, a play and a myth are built, and the clues each shape gives a reader.',
 next:'Next: how a poet\'s word choice or a playwright\'s directions build the mood.',
 scenes:[
  {title:'A poem',bg:'sky',els:[u('rc','rain',885,318,1),t('p1',320,120,'Clouds roll in, a rumbling crowd,',30,'ink',{a:'s'}),t('p2',320,165,'the sky turns green, the wind turns loud.',30,'ink',{a:'s'}),
    t('p3',320,260,'Then CRASH! Then BOOM!',34,'acc',{a:'s'}),t('p4',320,305,'Then rain, then calm.',30,'ink',{a:'s'}),u('bo','bolt',820,345,.8),
    p('br1','M290 95 Q270 95 270 120 V150 Q270 175 290 175','a2',{sw:4}),p('br2','M290 235 Q270 235 270 260 V290 Q270 315 290 315','a2',{sw:4}),t('st',150,215,'stanzas',32,'a2'),
    l('ln',165,120,262,120,'acc',{ar:1,sw:4}),t('lnl',112,128,'a line',28,'acc'),t('snd',480,410,'Rhythm and sound: you can HEAR the storm',32,'acc'),
    ...[0,1,2,3].map(i=>c('bt'+i,360+i*90,350,9,'a3'))],
   beats:[{say:'Poems, plays and myths are built differently, and each shape gives you clues.',do:seq('in',['p1','p2','p3','p4'],.35,.2)+'; pop rc @1.4; float rc 5 3 @1.8 ~*'},
          {say:'A poem is written in lines. A group of lines is a stanza, like a paragraph in a poem.',do:'float rc 5 3 @2.5 ~*; pulse p3 .06 2.2 @2.5 ~*; '+'draw ln; in lnl; hl p1 @.4; draw br1 @1.2; draw br2 @1.6; in st @1.8; pulse br1 .05 1.6 @2.4 ~*'},
          {say:'Poets use rhythm and sound. Rumble, crash, boom: you can almost hear the storm.',do:'float rc 5 3 @0.0 ~*; pulse p3 .06 2.2 @0.0 ~*; '+'in snd; '+seq('pop',ids('bt',4),.35,.2)+'; pop bo @1.4 ~.3; out bo @1.8 ~.2; pop bo @2.3 ~.2; pulse p3 .1 .45 @1.4 ~2.2; loop p3 6 0 .12 @1.4 ~1; '+ids('bt',4).map((id,i)=>`float ${id} 10 .9 @${(1.8+i*.22).toFixed(2)} ~*`).join('; ')}]},
  {title:'A play',els:[t('cast',480,62,'CAST:  MIA, a storm chaser  ·  RAY, her driver',26,'dim'),l('road',40,452,920,452,'line',{sw:8}),
    g('veh',260,400,[u('trk','truck',0,0,1.5),u('mia','person',-34,-76,.6,'a3'),u('ray','person',18,-76,.6,'a2')]),u('fn','tornado',820,360,1.3,'dim'),
    t('d1',480,140,'MIA: Turn left! The funnel is right there!',30,'ink'),t('sd',480,200,'(RAY grips the wheel and swerves.)',30,'a3'),t('d2',480,260,'RAY: Hold on to the radar!',30,'ink'),
    t('k1',220,510,'dialogue = spoken',26,'acc'),t('k2',640,510,'(stage directions) = acted, not said',26,'a3')],
   beats:[{say:'A play is a story meant to be acted. It starts with a cast of characters.',do:'in cast; pop veh @.6; pop fn @1.2; float fn 6 1.6 8 @1.6 ~*'},
          {say:'Dialogue is what the characters say, after their names.',do:'in d1; hl mia @.4; in d2 @1.2; hl ray @1.6; in k1 @2'},
          {say:'Stage directions, in parentheses, tell the actors what to do. Nobody says them out loud.',do:'in sd; hl sd @.6; by veh 120 -40 @1 ~.6; spin veh -8 @1 ~.4; by veh 120 40 @1.6 ~.6; spin veh 0 @1.6 ~.4; in k2 @2.2; float veh 3 .8 @2.4 ~*'}]},
  {title:'A myth',bg:'sky',els:[u('cl','cloud',220,150,1.5,'#5d6b7e'),u('cl2','cloud',740,150,1.5,'#5d6b7e'),u('bo','bolt',480,270,1.4),t('bm',480,120,'BOOM!',56,'acc'),
    t('q',480,400,'Why does thunder boom?',40,'acc'),t('m',480,470,'A myth explains nature, and often teaches a lesson',30,'a2'),u('hero','person',150,400,1.2,'a3'),u('hero2','person',810,400,1.2,'a2')],
   beats:[{say:'A myth is a very old story that explains something in nature, like why thunder booms or why seasons change.',do:'in cl; in cl2; in q @.4; move cl 390 160 @.8 ~1.4; move cl2 570 160 @.8 ~1.4; pop bo @2.2 ~.3; pop bm @2.3; pulse bm .12 .5 @2.4 ~1.6; out bo @3 ~.2; pop bo @3.4 ~.2; out bo @3.8 ~.2'},
          {say:'Long ago, people told myths about sky powers and heroes to explain storms and stars. Many myths teach a lesson too.',do:'out bm ~.3; pop hero @.4; pop hero2 @.8; move cl 300 150 @.4 ~1; move cl2 660 150 @.4 ~1; in m @1.6; float hero 6 1.8 @1.4 ~*; float hero2 6 2.1 @1.6 ~*; float cl 4 3 @1.6 ~*'}]},
  {title:'Sort the clues',els:[r('a',40,280,270,190,'bg2',{s:'a2',sw:4}),t('at',175,460,'POEM',36,'a2'),
    r('b',345,280,270,190,'bg2',{s:'a3',sw:4}),t('bt',480,460,'PLAY',36,'a3'),r('cc',650,280,270,190,'bg2',{s:'acc',sw:4}),t('ct',785,460,'MYTH',36,'acc'),
    ...GCLUE.map(([id,s,x,y])=>g(id,x,y,[r(id+'b',-120,-26,240,50,'line',{rx:12}),t(id+'t',0,10,s,27)])),
    t('nx',480,520,'Next: how word choice and directions build mood',26,'dim')],
   beats:[{say:'So: lines and stanzas mean a poem.',do:'pop a; in at; pop b @.2; in bt @.2; pop cc @.4; in ct @.4; '+seq('in',GCLUE.map(x=>x[0]),.1,.6)+'; move g0 175 386 @1.4 ~.8; grow g0 .8 @1.4; move g1 175 336 @1.8 ~.8; grow g1 .8 @1.8'},
          {say:'A cast, dialogue and stage directions mean a play.',do:'move g2 480 400 @.2 ~.8; grow g2 .8 @.2; move g3 480 356 @.6 ~.8; grow g3 .8 @.6; move g4 480 312 @1 ~.8; grow g4 .8 @1; hl b @1.8'},
          {say:'A story that explains nature, and teaches a lesson, means a myth.',do:'move g5 785 386 @.2 ~.8; grow g5 .8 @.2; move g6 785 336 @.6 ~.8; grow g6 .8 @.6; hl cc @1.4'},
          {say:'Next you will explain how a poet\'s word choice or a playwright\'s directions build the mood.',do:'float g0 3 2.2 @0.5 ~*; float g3 3 2.6 @0.5 ~*; float g5 3 3 @0.5 ~*; '+'in nx; pulse a .03 2.4 @.4 ~*; pulse cc .03 2.8 @.6 ~*'}]}],
 check:[{q:'In a play, what are the words in parentheses called?',c:['Stage directions','Dialogue','Stanzas','The cast'],why:'Stage directions tell actors what to do. They are acted, not spoken.'},
        {q:'What does a myth often explain?',c:['Something in nature, like thunder or the seasons','How to bake bread','The rules of a sport','Today\'s weather report'],why:'Myths are old stories that explain nature and often teach a lesson.'}]},

{id:'sv-purpose',teks:'r4.10',sub:'read',title:'Why did the author write it?',st:'The author\'s purpose',
 sum:'Inform, persuade or entertain: sorting texts by purpose and spotting the tools authors use.',
 next:'Next: explaining how word choice and text features help an author reach the purpose.',
 scenes:[
  {title:'Three big purposes',ph:[...PBPH(k=>'i'+k),[0,-22,'q'],[0,-60,'wx ps st']],els:[...PBIN(),...PSIGN(),t('q',480,70,'Every author has a reason',36),
    {...g('wx',480,170,[r('wxb',-180,-50,360,100,'bg2',{s:'a2',sw:3}),u('wxt','thermo',-148,6,.55,'bad'),t('wxa',26,-12,'Tuesday: 90°',30,'ink'),t('wxc',26,30,'Storms at 3 p.m.',30,'dim')]),pm:[[PBC.a[0],PBC.a[1]+60]]},
    {...g('ps',480,170,[r('psb',-205,-50,410,100,'bg2',{s:'a3',sw:3}),p('psm','M-190 -20 L-140 -34 V34 L-190 20Z',null,{f:'a3'}),t('psa',30,11,'Get a storm kit NOW!',30,'a3')]),pm:[[PBC.b[0],PBC.b[1]+60]]},
    {...g('st',480,170,[r('stb',-180,-50,360,100,'bg2',{s:'acc',sw:3}),u('stbk','book',-130,0,.6,'acc'),t('sta',30,-10,'The Night the',30,'ink'),t('stc',30,26,'Sky Turned Green',30,'ink')]),pm:[[PBC.c[0],PBC.c[1]+60]]}],
   beats:[{say:'Every author has a purpose, a reason for writing. The three big ones are to inform, to persuade, and to entertain.',do:'in q; '+seq('pop',['ba','bb','bc'],.6,.8)+'; '+seq('in',['bat','bbt','bct'],.6,.8)+'; '+seq('pop',['ia','ib','ic'],.6,1.2)+'; float ia 5 2.2 @2 ~*; pulse ib .1 .7 @2.6 ~*; spin ic 360 @3.2 ~*'},
          {say:'To inform means to teach facts, like a weather report.',do:'pop wx; hl wx @.8; move wx 185 420 @1.6 ~1; grow wx .4 @1.6 ~1; out wx @1.6 ~.6; hl ia @2.5; in bad @2.4; hl ba @2.6'},
          {say:'To persuade means to make you think or do something, like a sign that says get a storm kit now.',do:'pop ps; pulse ps .06 .5 @.6 ~1.4; move ps 480 420 @2.2 ~1; grow ps .4 @2.2 ~1; out ps @2.2 ~.6; hl ib @3.1; in bbd @3; hl bb @3.2'},
          {say:'To entertain means to tell a story you enjoy. One text can do more than one, but it usually has a main purpose.',do:'pop st; move st 775 420 @1.2 ~1; grow st .4 @1.2 ~1; out st @1.2 ~.6; hl ic @2.1; in bcd @2; hl bc @2.2; float ic 6 2.6 @3 ~*; float ia 5 2.2 @3.4 ~*'}]},
  {title:'Sort the texts',ph:[...PBPH2(),[0,-90,'x1 x2 x3',.75],[0,-110,'k1 k2 k3']],els:[...PBIN(),
    ...PCARD.map(([id,s],i)=>({...g(id,480,150,[r(id+'b',-350,-34,700,68,'bg2',{s:'line',sw:3}),t(id+'t',0,9,s,26)]),pm:[[PBC2['abc'[i]][0],PBC2['abc'[i]][1]+90]]})),
    t('k1',480,230,'a fact you can check',26,'a2'),t('k2',480,230,'clue word: SHOULD (one clue, not a rule)',26,'a3'),t('k3',480,230,'a character and a plot',26,'acc'),
    t('y1',185,428,'fact: 200 mph',26,'ink'),t('y2',480,428,'clue: SHOULD',26,'ink'),t('y3',775,428,'Rex the beagle',26,'ink')],
   beats:[{say:'Let\'s sort. Tornado winds can top 200 miles per hour. That is a fact you can check, so it informs.',do:'in x1; hl x1 @.8; in k1 @1.4; out k1 @2.8 ~.3; move x1 185 420 @2.8 ~1; grow x1 .36 @2.8 ~1; out x1 @2.8 ~.6; pop y1 @3.6; hl ba @3.8'},
          {say:'Every family should practice a tornado drill. Should is a clue word, one clue and not a rule. Here it persuades.',do:'in x2; hl x2 @.9; in k2 @1.2; out k2 @2.6 ~.3; move x2 480 420 @2.6 ~1; grow x2 .36 @2.6 ~1; out x2 @2.6 ~.6; pop y2 @3.4; hl bb @3.6'},
          {say:'Rex the beagle barked at the green sky. A character and a plot. It entertains.',do:'in x3; in k3 @1.2; out k3 @2.6 ~.3; move x3 775 420 @2.6 ~1; grow x3 .36 @2.6 ~1; out x3 @2.6 ~.6; pop y3 @3.4; hl bc @3.6; pulse bc .03 2.4 @4 ~*'}]},
  {title:'Tools for the job',ph:[[140,-120,'dg',.8],[-150,25,'mg mw1 mw2',.8,480,200],[-440,200,'bk',.8],[390,-256,'l1'],[100,-111,'l2'],[-190,64,'l3'],[0,40,'ask']],els:[
    g('dg',190,200,[r('dgb',-110,-70,220,140,'bg2',{s:'a2',sw:3}),t('dgh',0,-42,'TORNADOES',24,'a2'),l('dg1',-70,50,-70,-10,'a2',{sw:22,cap:'butt'}),l('dg2',-30,50,-30,-24,'a2',{sw:22,cap:'butt'}),l('dg3',10,50,10,0,'a2',{sw:22,cap:'butt'}),l('dg4',50,50,50,-30,'a2',{sw:22,cap:'butt'})]),
    g('mg',480,200,[p('mgb','M-60 -20 L40 -64 V64 L-60 20Z',null,{f:'a3'}),r('mgh',-84,-22,26,44,'a3',{rx:6}),t('mgw',0,90,'MUST!',30,'a3')]),
    p('mw1','M560 160 Q580 200 560 240','a3',{sw:5}),p('mw2','M586 140 Q614 200 586 260','a3',{sw:5}),
    g('bk',770,210,[u('bkb','book',0,20,1.2,'acc'),g('bub',30,-80,[r('bubr',-70,-30,140,56,'ink',{rx:24}),t('bubt',0,8,'"Run!"',26,'bg',{halo:'ink'})]),t('dots',86,40,'. . .',40,'acc')]),
    t('l1',190,346,'headings, diagrams',26,'a2'),t('l2',480,346,'strong words',26,'a3'),t('l3',770,346,'dialogue, suspense',26,'acc'),
    t('ask',480,450,'Ask: what does the author want me to KNOW, THINK or FEEL?',28,'acc',{pt:'Ask: what does the author want\nme to KNOW, THINK or FEEL?'})],
   beats:[{say:'Authors pick tools to fit their purpose. Headings and diagrams inform.',do:'pop dg; '+seq('draw',['dg1','dg2','dg3','dg4'],.3,.6)+'; in l1 @1.8'},
          {say:'Strong words like should and must persuade.',do:'pop mg; draw mw1 @.6; draw mw2 @.9; in l2 @1.2; pulse mg .06 .6 @.6 ~2; pulse mw2 .08 .6 @1.2 ~*'},
          {say:'Dialogue and suspense entertain.',do:'pop bk; pop bub @.6; in l3 @1; pulse dots .15 .9 @1 ~*'},
          {say:'So ask yourself: what does the author want me to know, think, or feel? Next you will explain how those tools help the author reach the purpose.',do:'pop ask; float dg 5 2.8 @1 ~*; float mg 5 3.2 @1.3 ~*; float bk 5 2.4 @1.6 ~*'}]}],
 check:[{q:'"Everyone should build a storm kit today!" What is the purpose?',c:['To persuade','To inform','To entertain','To describe a character'],why:'"Should" tries to get you to do something. That is persuading.'},
        {q:'A text with headings, facts and a diagram is most likely written to:',c:['Inform','Entertain','Persuade','Make you laugh'],why:'Headings, facts and diagrams are tools for teaching, which is informing.'}]},

{id:'sv-erosion',teks:'s4.10',sub:'sci',title:'Break, move, drop',
 sum:'Ice cracks rock (weathering), a river carries the pieces (erosion) and drops them in a delta (deposition).',
 next:'Next: how these slow changes carve canyons, and testing it in the Erosion Table lab.',
 bg:'sky',
 scenes:[
  {title:'Weathering: break',bg:'sky',els:[g('rk',480,330,[u('ra','rock',-40,0,2,'#8b8f99'),u('rb','rock',60,0,2,'#7d818a')]),u('dr',  'drop',490,160,1.2),p('crack','M488 250 L478 300 L494 340 L482 400','#2a3340',{sw:6}),
    t('ice',712,240,'Water freezes and grows!',30,'a2',{o:0}),t('h',480,90,'1. WEATHERING = breaking rock',40,'acc')],
   beats:[{say:'Earth\'s surface changes in three steps. Step one is weathering: breaking rock into pieces.',do:'float rk 3 2.4 @1.2 ~*; pulse ice .06 2.2 @1.2 ~*; '+'in h; draw crack @1 ~1.4'},
          {say:'Rain seeps into a crack. At night it freezes, and ice takes up more space than water, so it pushes the crack wider.',do:'float rk 3 2.4 @0.0 ~*; pulse ice .06 2.2 @0.0 ~*; '+'move dr 486 300 @.2 ~1.4; col crack #9fe3ff @2.2; in ice @2.4; by ra -30 0 @3.2 ~1; by rb 30 0 @3.2 ~1',min:5},
          {say:'Over and over, freeze and thaw, until the rock splits. Plant roots can crack rock too.',do:'by ra -40 10 ~1.2; by rb 40 10 ~1.2; spin rb 12 @.3'+'; float rb 4 2.6 @1.3 ~*'}]},
  {title:'Erosion: move',els:[p('hill','M0 180 Q300 200 520 360 T960 470 V540 H0Z',null,{f:'#4a5a3c'}),p('riv','M60 200 Q300 230 520 380 T940 480','a2',{sw:18}),
    ...[0,1,2,3,4].map(i=>c('pb'+i,90+i*26,205+i*3,8,'#c9b48a')),t('h',480,80,'2. EROSION = moving the pieces',40,'acc'),t('o',700,190,'wind · waves · ice · gravity',30,'a2')],
   beats:[{say:'Step two is erosion: moving the pieces. Running water carries sand and pebbles downhill.',do:'in h; draw riv ~1.6; '+[0,1,2,3,4].map(i=>`move pb${i} ${560+i*60} ${395+i*16} @${(1+i*.3).toFixed(1)} ~2.4`).join('; '),min:5},
          {say:'Wind blows sand, ocean waves move beaches, and gravity pulls rocks down in landslides.',do:'pulse o .06 2.4 @0.5 ~*; float pb0 6 1.6 @0.5 ~*; float pb1 6 1.9 @0.5 ~*; '+'in o'+'; pulse o .03 2.6 @0.5 ~*'}]},
  {title:'Deposition: drop',els:[r('sea',560,250,400,290,'#1f4f7a',{rx:0}),p('land','M0 250 H560 V540 H0Z',null,{f:'#4a5a3c'}),p('riv','M0 330 Q300 320 560 360','a2',{sw:20}),
    p('delta','M560 330 L700 290 L760 360 L700 430 L560 400Z',null,{f:'#c9b48a',px:560,py:365}),...[0,1,2,3].map(i=>c('sd'+i,120+i*60,330,9,'#c9b48a')),
    t('h',480,80,'3. DEPOSITION = dropping them',40,'acc'),t('sl',760,180,'River slows down here',30,'a2'),r('dbk',600,444,320,52,'rgba(7,18,28,.75)',{rx:10}),t('dl',760,480,'new land: a delta',32,'acc')],
   beats:[{say:'Step three is deposition: dropping the pieces somewhere new.',do:'in h; draw riv'},
          {say:'When the river meets the ocean, it slows down and cannot carry its load. The sand drops and piles up into new land called a delta.',do:'pulse delta .05 2.4 @3.7 ~*; pulse dl .05 2.8 @3.7 ~*; '+'in sl; '+[0,1,2,3].map(i=>`move sd${i} ${600+i*30} ${350+(i%2)*20} @${(.6+i*.3).toFixed(1)} ~1.6`).join('; ')+'; pop delta @2.6 ~1; in dbk @3.2; in dl @3.2'+'; pulse dbk .03 2.6 @3.7 ~*',min:5}]},
  {title:'Slow it down',els:[p('hill','M80 460 Q300 200 520 200 T900 460Z',null,{f:'#5b4a33'}),...[0,1,2,3,4,5].map(i=>u('gr'+i,'tree',200+i*110,300-Math.sin(i/5*Math.PI)*80,.7)),
    t('k',480,500,'Roots hold soil in place',34,'good'),t('w',480,90,'Break · Move · Drop',48,'acc'),t('nx',480,150,'Next: canyons, and the Erosion Table lab',30,'dim')],
   beats:[{say:'Plants slow erosion, because their roots hold soil in place. That is why people plant grass on hillsides.',do:'pulse k .06 2.4 @1.9 ~*; float gr3 5 2 @1.9 ~*; float gr5 5 2.4 @1.9 ~*; '+seq('pop',ids('gr',6),.2,0)+'; in k @1.4'},
          {say:'Remember: break, move, drop. Weathering, erosion, deposition.',do:'pop w'},
          {say:'Next you will see how these slow changes carved canyons, and you can test it yourself in the Erosion Table lab.',do:'float gr4 5 2.2 @0.5 ~*; pulse k .05 2.6 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'Water freezes in a crack and splits a rock. Which step is that?',c:['Weathering','Erosion','Deposition','Evaporation'],why:'Breaking rock into pieces is weathering.'},
        {q:'A river slows down at the ocean and drops its sand. Which step is that?',c:['Deposition','Weathering','Erosion','Condensation'],why:'Dropping the pieces somewhere new is deposition. It can build a delta.'}]},

{id:'sv-moon',teks:'s4.9',sub:'sci',title:'Why the Moon changes shape',st:'Why the Moon changes',
 sum:'The Sun always lights half the Moon; as it orbits Earth we see more or less of that lit half.',
 next:'Next: collecting Moon and shadow data to predict the pattern.',
 scenes:[
  {title:'Half is always lit',bg:'night',els:[...[0,1,2].map(i=>c('lb'+i,170,246+i*24,9,'acc')),u('sun','sun',70,270,2.2),u('ea','earth',560,270,1),c('orb',560,270,190,null,{s:'line',sw:2,dash:'6 8'}),
    g('mn',750,270,[c('md',0,0,28,'#2a3340'),p('ml','M0 -28 A28 28 0 0 0 0 28 Z',null,{f:'#f3efd8'})]),t('h',600,70,'The Sun lights the half facing it',34,'acc'),l('ray',160,270,700,270,'acc',{sw:3,dash:'10 10'})],
   beats:[{say:'The Moon makes no light of its own. The Sun always lights half of it: the half facing the Sun.',do:'float sun 4 2.4 @1 ~*; '+'in lb0 @2.2 ~.3; in lb1 @2.2 ~.3; in lb2 @2.2 ~.3; loop lb0 380 0 1.8 @2.2 ~*; loop lb1 380 0 1.8 @2.8 ~*; loop lb2 380 0 1.8 @3.4 ~*; '+'in h; draw ray @.6; hl mn @1.6'},
          {say:'The Moon travels around Earth about once a month. As it moves, we see different amounts of that lit half.',do:'float sun 4 2.4 ~*; '+'in lb0 @0.0 ~.3; in lb1 @0.0 ~.3; in lb2 @0.0 ~.3; loop lb0 380 0 1.8 @0.0 ~*; loop lb1 380 0 1.8 @0.6 ~*; loop lb2 380 0 1.8 @1.2 ~*; '+'out ray; draw orb; orbit mn 560 270 190 0 -360 @1 ~*',min:6}]},
  {title:'The phases in order',bg:'night',ph:[...[0,1,2,3,4,5,6,7].flatMap(i=>[[MPH(i)[0]-(92+i*104),MPH(i)[1]-230,'f'+i],[MPH(i)[0]-(92+i*104),MPH(i)[1]+68-(296+(i%2)*66),'n'+i]]),
     [MPH(0)[0]-92,MPH(0)[1]-230,'sel'],[180,-62,'wx'],[-220,150,'wn'],[-170,30,'mo me md sr srl lp0 lp1 lp2'],[10,5,'d']],
   els:[...[0,.125,.25,.375,.5,.625,.75,.875].map((ph,i)=>u('f'+i,'phase',92+i*104,230,1,null,{opt:ph})),
    ...['new','waxing\ncrescent','first\nquarter','waxing\ngibbous','full','waning\ngibbous','third\nquarter','waning\ncrescent'].map((s,i)=>t('n'+i,92+i*104,296+(i%2)*66,s,24,'dim')),
    c('mo',870,450,52,null,{s:'line',sw:2}),u('me','earth',870,450,.32),c('md',818,450,9,'#f3efd8'),l('sr',700,450,792,450,'acc',{sw:3,ar:1}),t('srl',700,430,'sunlight',22,'acc',{a:'s'}),...[0,1,2].map(i=>c('lp'+i,700+i*22,450,9,'acc',{o:0})),
    c('sel',92,230,48,null,{s:'acc',sw:4,o:0,pm:[1,2,3,4,5,6,7,0].map(i=>[MPH(i)[0]-MPH(0)[0]+92,MPH(i)[1]-MPH(0)[1]+230])}),t('wx',300,110,'waxing = growing',34,'a2'),t('wn',700,110,'waning = shrinking',34,'a3'),t('d',360,470,'about 29½ days, then it starts again',30,'acc',{pt:'about 29½ days,\nthen it starts again'})],
   beats:[{say:'From Earth, here is what we see. At new moon, the lit half faces away from us, so the Moon looks dark.',do:'in mo; in me; draw sr; in srl; pop md @.4; pop f0 @.6; in n0 @.6; hl md @1.2; in sel @.8; pulse sel .14 1.3 @1.6 ~*; spin me 120 @1.6 ~*; '+[0,1,2].map(i=>`in lp${i} @1.4; loop lp${i} 66 0 1.5 @1.4 ~*`).join('; ')},
          {say:'Then it waxes, which means grows: waxing crescent, first quarter, waxing gibbous.',do:'in wx; out lp0 ~.3; out lp1 ~.3; out lp2 ~.3; '+seq('pop',['f1','f2','f3'],.8,.6)+'; '+seq('in',['n1','n2','n3'],.8,.6)+'; '+[1,2,3].map(i=>`move sel ${92+i*104} 230 @${(.4+(i-1)*.8).toFixed(1)} ~.5`).join('; ')+'; orbit md 870 450 52 180 135 @.6 ~.6; orbit md 870 450 52 135 90 @1.4 ~.6; orbit md 870 450 52 90 45 @2.2 ~.6'},
          {say:'At full moon we see the whole lit half. Then it wanes, or shrinks: waning gibbous, third quarter, waning crescent.',do:'pop f4; in n4; move sel 508 230 ~.5; '+[5,6,7].map(i=>`move sel ${92+i*104} 230 @${(1.6+(i-5)*.8).toFixed(1)} ~.5`).join('; ')+'; orbit md 870 450 52 45 0 ~.6; in wn @1.4; '+seq('pop',['f5','f6','f7'],.8,1.8)+'; '+seq('in',['n5','n6','n7'],.8,1.8)+'; orbit md 870 450 52 0 -45 @1.8 ~.6; orbit md 870 450 52 -45 -90 @2.6 ~.6; orbit md 870 450 52 -90 -135 @3.4 ~.6'},
          {say:'The whole cycle takes about 29 and a half days, and then it starts again.',do:'pulse mo .06 2.2 @2.3 ~*; pulse d .04 2.8 @2.3 ~*; '+'in d; move sel 92 230 @.4 ~1.2; orbit md 870 450 52 -135 -180 @.4 ~1.2; orbit md 870 450 52 180 -180 @1.8 ~*'}]},
  {title:'Predict it',bg:'night',els:[u('m1','phase',300,250,2,null,{opt:.25}),u('m2','phase',660,250,2,null,{opt:.5}),l('ar',400,250,560,250,'acc',{sw:6,ar:1}),t('l1',300,370,'tonight: first quarter',30),t('l2',660,370,'about 1 week later: full',30,'acc'),
    t('no',480,470,'Not Earth\'s shadow: just our view of the lit half',30,'a2')],
   beats:[{say:'Because the pattern repeats, you can predict it. Tonight is a first quarter moon.',do:'float m1 5 2.4 @0.5 ~*; pulse l1 .05 2.8 @0.5 ~*; '+'pop m1; in l1'},
          {say:'It keeps waxing, and about a week later it is full.',do:'draw ar; pop m2 @1; in l2 @1'},
          {say:'Remember, phases are not Earth\'s shadow. They are just our view of the lit half changing. Next you will collect Moon and shadow data and predict the pattern.',do:'float m1 5 2.4 @0.5 ~*; float m2 5 2.8 @0.5 ~*; '+'in no'+'; pulse no .03 2.6 @0.5 ~*'}]}],
 check:[{q:'Why does the Moon seem to change shape?',c:['We see different amounts of its lit half as it orbits Earth','Earth\'s shadow covers part of it every night','The Moon makes more light some nights','Clouds cover parts of it'],why:'The Sun always lights half. Our view of that half changes as the Moon orbits.'},
        {q:'Tonight is a first quarter moon. About one week later it will be:',c:['Full','New','Third quarter','Waning crescent'],why:'From first quarter it keeps waxing for about a week, until full.'}]},

{id:'sv-shadows',teks:'s4.9',sub:'sci',title:'Shadows through the day',
 sum:'The Sun\'s path from east to west makes shadows long, short, then long again, because Earth spins.',
 next:'Next: using data on shadows, seasons and the Moon to predict patterns.',
 scenes:[
  {title:'Long, short, long',bg:'sky',els:[u('cl1','cloud',260,110,.9,'#c9d4e2'),u('cl2','cloud',700,80,.7,'#c9d4e2'),r('gnd',0,440,960,100,'#7fae5a',{rx:0}),u('sun','sun',100,440,1.1),p('pole','M480 440 V300','#d9c9a3',{sw:10}),
    p('sh1','M480 436 L860 446 L860 462 L480 448Z',null,{f:'#1d2a14',o:0}),p('sh2','M480 436 L545 446 L545 460 L480 448Z',null,{f:'#1d2a14',o:0}),p('sh3','M480 436 L100 446 L100 462 L480 448Z',null,{f:'#1d2a14',o:0}),
    t('e',60,525,'EAST',28,'a2',{a:'s'}),t('w',900,525,'WEST',28,'a2',{a:'e'}),t('lab',480,230,'Morning: long shadow',38,'acc',{ts:['Morning: long shadow','Midday: shortest shadow','Evening: long again']})],
   beats:[{say:'A shadow forms when something blocks sunlight. Shadows make a pattern you can predict. Watch a flagpole\'s shadow through one sunny day.',do:'float cl1 5 2.2 ~*; float cl2 5 2.6 ~*; '+'in cl1 @0.5 ~.6; in cl2 @0.5 ~.6; float cl1 3 7 40 @0.5 ~*; float cl2 3 8 -36 @0.5 ~*; '+'in e; in w'},
          {say:'In the morning, the Sun is low in the east. A low Sun makes a long shadow, pointing west.',do:'float cl1 5 2.2 ~*; float cl2 5 2.6 ~*; '+'pulse lab .04 2.6 @1.5 ~*; float cl1 5 2.2 @1.5 ~*; float cl2 5 2.6 @1.5 ~*; '+'orbit sun 480 440 380 180 205 ~1.2; in sh1 @1; in lab @1'},
          {say:'At midday the Sun is highest in the sky, so the shadow is the shortest of the day.',do:'float cl1 5 2.2 ~*; float cl2 5 2.6 ~*; '+'orbit sun 480 440 380 205 270 ~2; out sh1 @.4; in sh2 @1.4; swap lab 1 @1.4'},
          {say:'In the evening the Sun sinks in the west, and the shadow grows long again, pointing east.',do:'float cl1 5 2.2 ~*; float cl2 5 2.6 ~*; '+'orbit sun 480 440 380 270 335 ~2; out sh2 @.4; in sh3 @1.4; swap lab 2 @1.4'+'; float sun 4 2.6 @2.0 ~*'}]},
  {title:'Earth spins',stack:0,bg:'night',els:[u('sun','sun',90,270,2),g('eg',560,270,[u('ea','earth',0,0,2.6),u('me','person',0,-104,.5,'acc')]),p('nt','M560 166 A104 104 0 0 1 560 374 Z',null,{f:'#000',o:.55}),
    t('h',620,50,'One spin = one day',40,'acc'),t('d',300,480,'day side',30,'acc'),t('n',800,480,'night side',30,'dim')],
   beats:[{say:'The Sun is not really moving across the sky. Earth spins once every day, and that makes day and night.',do:'in h; spin eg -360 @1 ~5; in d @1; in n @1.4',min:6},
          {say:'Your side of Earth turns toward the Sun in the morning, and away from it at night.',do:'float sun 4 2.4 @0.0 ~*; pulse h .04 2.8 @0.0 ~*; '+'hl me'+'; float me 4 2.6 @0.8 ~*'}]},
  {title:'Read the data',els:[l('ax',140,440,820,440,'ink',{sw:4}),l('ay',140,440,140,120,'ink',{sw:4}),
    l('b1',260,440,260,160,'a2',{sw:60,cap:'butt'}),l('b2',480,440,480,380,'acc',{sw:60,cap:'butt'}),l('b3',700,440,700,170,'a3',{sw:60,cap:'butt'}),
    t('x1',260,490,'9 a.m.',30),t('x2',480,490,'midday',30),t('x3',700,490,'4 p.m.',30),t('yl',150,150,'shadow length',24,'dim',{a:'s'}),t('pat',480,62,'long · short · long',40,'acc'),
    t('sum',480,100,'Midday is shortest, and shortest of all in summer.',26,'good')],
   beats:[{say:'Scientists record shadow lengths and graph them. The pattern pops out: long, short, long.',do:'draw ax; draw ay; draw b1 @.6; draw b2 @1.2; draw b3 @1.8; in x1 @.6; in x2 @1.2; in x3 @1.8; in yl; pop pat @2.6'},
          {say:'In summer the midday Sun climbs higher, so midday shadows are even shorter than in winter. Next you will use data like this to predict shadows, seasons and Moon phases.',do:'pulse sum .05 2.4 @0.5 ~*; pulse pat .05 2.8 @0.5 ~*; '+'in sum'+'; pulse sum .03 2.6 @0.5 ~*'}]}],
 check:[{q:'When is your shadow shortest?',c:['Around midday','Early morning','Just before sunset','At sunrise'],why:'The Sun is highest in the sky near midday, so shadows are shortest then.'},
        {q:'What really causes the Sun to rise and set?',c:['Earth spins once a day','The Sun circles Earth every day','The Moon blocks the Sun','Clouds move across the sky'],why:'Earth\'s spin turns your side toward the Sun and away from it.'}]},

{id:'sv-watercycle',teks:'s4.10c',sub:'sci',title:'The water cycle loop',
 sum:'The Sun lifts water as vapor, it cools into clouds, falls as rain and runs back to the ocean.',
 next:'Next: weather versus climate, and how the water cycle feeds storms.',
 scenes:[
  {title:'Evaporation',bg:'sky',els:[r('sea',0,400,960,140,'#1f4f7a',{rx:0}),g('swv',0,0,[p('sw',Array.from({length:14},(_,i)=>`M${-80+i*80} 418 q20 -8 40 0 t40 0`).join(' '),'#5a8fc0',{sw:3})]),u('sun','sun',820,110,1.3),
    ...[0,1,2,3,4].map(i=>p('v'+i,`M${200+i*120} 420 q10 -12 0 -24 q-10 -12 0 -24 q10 -12 0 -24`,'#cfeeff',{sw:4,px:200+i*120,py:384})),
    t('h',380,90,'EVAPORATION',44,'acc'),t('d',380,150,'liquid water → invisible vapor',30,'a2')],
   beats:[{say:'Water on Earth moves in a loop called the water cycle, and the Sun powers it.',do:'pop sun; hl sun @1; loop sw 80 0 3 ~*; spin sun 30 @.6 ~*'},
          {say:'The Sun warms the ocean. Water evaporates: it turns into invisible water vapor and rises.',do:'in h; in d @.4; '+[0,1,2,3,4].map(i=>`in v${i} @${(.3+i*.25).toFixed(2)}; by v${i} 0 -160 @${(.5+i*.25).toFixed(2)} ~2.4; out v${i} @${(2.2+i*.25).toFixed(2)} ~.8`).join('; ')+'; loop sw 80 0 3 ~*',min:5}]},
  {title:'Condensation',bg:'sky',els:[r('sea',0,400,960,140,'#1f4f7a',{rx:0}),...[0,1,2,3].map(i=>p('w'+i,`M${330+i*100} 400 q10 -12 0 -24 q-10 -12 0 -24`,'#cfeeff',{sw:4,px:330+i*100,py:376})),u('cl','cloud',480,170,.4,'#dfe6ee'),...[0,1,2,3,4,5,6,7].map(i=>c('dd'+i,480+Math.round(190*Math.cos(i*.8)),170+Math.round(80*Math.sin(i*.8)),10,'#cfeeff')),...[0,1,2].map(i=>p('vx'+i,`M${[120,170,840][i]} 396 q10 -12 0 -24 q-10 -12 0 -24`,'#cfeeff',{sw:4,o:0})),t('h',480,330,'CONDENSATION',44,'acc'),t('d',480,385,'cool vapor → tiny droplets → a cloud',30,'a2'),t('cold',830,120,'cold up high',28,'dim')],
   beats:[{say:'High up, the air is cold. The vapor cools and condenses into tiny droplets of water. You can see the same thing on a cold glass of water on a hot day.',do:'in cold; in h @.6; in d @1; '+[0,1,2,3].map(i=>`in w${i} @${(.2+i*.5).toFixed(1)} ~.4; move w${i} 480 230 @${(.4+i*.5).toFixed(1)} ~2.6; out w${i} @${(2.4+i*.5).toFixed(1)} ~.6`).join('; ')+'; grow cl 1 @1.6 ~4; '+[0,1,2,3,4,5,6,7].map(i=>`pop dd${i} @${(4.4+i*.6).toFixed(1)}; move dd${i} ${470+(i%3)*10} 175 @${(5+i*.6).toFixed(1)} ~1.4; out dd${i} @${(6.2+i*.6).toFixed(1)} ~.3`).join('; ')+'; float cl 4 2.2 @6 ~*; '+[0,1,2].map(i=>`in vx${i} @${(3.6+i*.4).toFixed(1)}; loop vx${i} 0 -150 ${(2.2+i*.3).toFixed(1)} @${(3.6+i*.4).toFixed(1)} ~*`).join('; ')},
          {say:'Billions of droplets crowd together, and that makes a cloud. The droplets bump and grow heavier.',do:'grow cl 2.4 ~2.4; hl cl @2.6; float cl 5 2.4 @3 ~*; '+[0,1,2].map(i=>`loop vx${i} 0 -150 ${(2.2+i*.3).toFixed(1)} ~*`).join('; ')}]},
  {title:'Precipitation and runoff',bg:'sky',els:[c('rp',790,470,16,null,{s:'#cfeeff',sw:3}),u('mt','mountain',300,380,3,'#6d7a8c'),u('cl','rain',360,120,2,'#7d8da0'),r('sea',620,430,340,110,'#1f4f7a',{rx:0}),
    p('riv','M340 330 Q470 400 640 450','a2',{sw:12}),...[0,1,2,3,4,5].map(i=>l('rn'+i,290+i*28,180,280+i*28,240,'a2',{sw:4})),t('h',700,120,'PRECIPITATION',40,'acc'),t('d',700,170,'rain, snow, sleet, hail',28,'a2'),r('rbk',578,268,364,48,'rgba(7,18,28,.75)',{rx:10}),t('r',760,300,'runs back to the ocean',28,'a2')],
   beats:[{say:'When the drops get too heavy, they fall as precipitation: rain, snow, sleet or hail.',do:'float cl 4 2.4 ~*; '+'in h; in d @.4; '+seq('draw',ids('rn',6),.15,.6)},
          {say:'The water runs downhill into rivers or soaks into the ground, and rivers carry it back to the ocean. Then the loop starts again.',do:'loop rn0 -6 30 .8 @2.7 ~*; loop rn1 -6 30 .8 @2.7 ~*; loop rn2 -6 30 .8 @2.7 ~*; loop rn3 -6 30 .8 @2.7 ~*; loop rn4 -6 30 .8 @2.7 ~*; loop rn5 -6 30 .8 @2.7 ~*; in rp @2.7 ~.3; pulse rp .5 1.2 @2.7 ~*; '+'draw riv ~2; in rbk @1.6; in r @1.6; '+ids('rn',6).map((id,i)=>`loop ${id} 0 30 .5 @${(i*.08).toFixed(2)} ~*`).join('; ')}]},
  {title:'Storm fuel',bg:'sky',els:[u('tc','cloud',560,230,3.0,'#5d6b7e'),u('bo','bolt',560,300,1.2),l('up',200,470,200,180,'a3',{sw:8,ar:1}),t('wm',200,510,'warm, wet air rises fast',28,'a3'),
    t('w1',640,430,'Weather = today',30,'acc'),t('w2',640,478,'Climate = the usual, over years',30,'a2'),t('nx',480,80,'Next: weather vs climate',30,'dim')],
   beats:[{say:'Storm chasers love this part. When warm, wet air rises fast, condensation builds giant thunderstorm clouds.',do:'draw up; in wm @.6; grow tc 1.15 @1 ~2; pop bo @2.6'},
          {say:'Weather is what the air is doing today. Climate is the usual pattern over many years. Next you will compare them, and see how the water cycle feeds storms.',do:'float tc 4 2.6 @3.5 ~*; pulse w2 .05 2.2 @3.5 ~*; '+'in w1; in w2 @1.6; in nx @3'+'; pulse nx .03 2.6 @3.5 ~*'}]}],
 check:[{q:'Water vapor cools high in the sky and forms a cloud. What is that step called?',c:['Condensation','Evaporation','Precipitation','Erosion'],why:'Vapor cooling into tiny droplets is condensation.'},
        {q:'What powers the water cycle?',c:['The Sun','The Moon','Wind turbines','Earth\'s core'],why:'The Sun\'s heat makes water evaporate and keeps the loop going.'}]},

{id:'sv-regions',teks:'ss4.6',sub:'ss',title:'The four regions of Texas',st:'Four regions of Texas',
 sum:'Map layers zoom in on the Coastal Plains, North Central Plains, Great Plains, and Mountains and Basins.',
 next:'Next: how each region\'s land shaped where people settled.',
 scenes:[
  {title:'One big state',bg:'map',els:[p('tx',TXO,'ink',{sw:5}),u('cp','compass',840,110,1.2),l('ew',860,462,180,462,'acc',{sw:7,ar:1}),t('lab',520,510,'going west: higher and drier',28,'acc'),t('h',760,300,'Texas',40,'dim')],
   beats:[{say:'Texas is huge, so geographers split it into four regions, based on land, climate and natural resources.',do:'float cp 4 2.2 @2.2 ~*; pulse h .05 2.6 @2.2 ~*; '+'draw tx ~2; in h; pop cp @1.6'},
          {say:'Start at the Gulf in the southeast and travel west. The land gets higher, and drier.',do:'float cp 4 2.2 @0.0 ~*; pulse h .05 2.6 @0.0 ~*; '+'draw ew ~1.6; in lab @1.2'+'; pulse lab .03 2.6 @1.7 ~*'}]},
  {title:'The regions',bg:'map',els:[p('cp',REG('cp'),null,{f:'#6fa8dc',o:0}),p('ncp',REG('ncp'),null,{f:'#8fc46a',o:0}),p('gp',REG('gp'),null,{f:'#e3c75a',o:0}),p('mb',REG('mb'),null,{f:'#d9925b',o:0}),p('tx',TXO,'ink',{sw:4}),
    t('l1',800,300,'Coastal Plains',30,'#6fa8dc'),t('l1b',800,340,'flat, rainy · Houston · rice',24,'ink'),t('l2',800,150,'North Central Plains',30,'#8fc46a'),t('l2b',800,190,'prairies · Dallas · cattle',24,'ink'),
    t('l3',262,80,'Great Plains',30,'#e3c75a',{a:'e'}),t('l3b',262,112,'Panhandle · wheat\nPalo Duro Canyon',24,'ink',{a:'e'}),t('l4',150,460,'Mountains and Basins',28,'#d9925b',{a:'s'}),t('l4b',150,495,'desert · El Paso · Big Bend',24,'ink',{a:'s'})],
   beats:[{say:'The Coastal Plains: flat, rainy land along the Gulf, with Houston, oil, rice, and hurricanes.',do:'in cp; in l1; in l1b @.5'},
          {say:'The North Central Plains: rolling prairies, Dallas and Fort Worth, and cattle ranches.',do:'in ncp; in l2; in l2b @.5'},
          {say:'The Great Plains: high, flat land in the Panhandle, with wheat fields and Palo Duro Canyon.',do:'pulse ncp .05 2.2 @1.0 ~*; pulse gp .03 2.6 @1.0 ~*; '+'in gp; in l3; in l3b @.5'},
          {say:'The Mountains and Basins: desert and mountains in the far west, with El Paso and Big Bend.',do:'pulse ncp .05 2.2 @1.0 ~*; pulse gp .03 2.6 @1.0 ~*; '+'in mb; in l4; in l4b @.5'+'; pulse l4b .03 2.6 @1.0 ~*'}]},
  {title:'Rain decides a lot',els:[l('ax',200,450,760,450,'ink',{sw:4}),l('be',600,450,600,140,'a2',{sw:90,cap:'butt'}),l('bw',360,450,360,400,'a3',{sw:90,cap:'butt'}),t('le',600,500,'East Texas',30),t('lw',360,500,'Far West Texas',30),
    t('ve',600,110,'over 50 inches a year',30,'a2'),t('vw',360,370,'under 10 inches',30,'a3'),u('tr','tree',820,380,1.2),u('rk','rock',130,410,.8,'#c9a46b')],
   beats:[{say:'Rain explains a lot. East Texas can get over 50 inches of rain a year. Far West Texas gets less than 10.',do:'float tr 4 2 @3.3 ~*; pulse ve .05 2.4 @3.3 ~*; pulse vw .05 2.8 @3.3 ~*; '+'draw ax; draw be @.4 ~1.4; in ve @1.6; draw bw @2.2 ~.8; in vw @2.8; in le @.4; in lw @2.2'},
          {say:'That is why there are pine forests in the east and deserts in the west.',do:'float tr 4 2 @1.0 ~*; pulse ve .05 2.4 @1.0 ~*; pulse vw .05 2.8 @1.0 ~*; '+'pop tr; pop rk @.5'+'; float rk 4 2.6 @1.0 ~*'}]},
  {title:'Home base',bg:'map',els:[p('cp',REG('cp'),null,{f:'#6fa8dc'}),p('tx',TXO,'ink',{sw:4}),u('rc','rain',650,120,.8),
    p('hu','M712 440 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M716 424 Q752 416 750 450 M724 456 Q688 464 690 430','a2',{sw:6,px:720,py:440}),
    c('rp0',560,288,16,null,{s:'acc',sw:3}),c('rp1',560,288,16,null,{s:'acc',sw:3}),u('pin','flag',560,120,.7,'acc',{idle:0}),
    ...[0,1,2].map(i=>p('sg'+i,`M${640+i*40} ${520-i*40} q14 -14 28 0 t28 0`,'a2',{sw:5,px:668+i*40,py:520-i*40})),t('hl',792,230,'Storm HQ:\non the Coastal Plains',26,'acc'),r('nxp',662,398,276,84,'bg2',{s:'line',sw:3,rx:14}),t('nx',800,432,'Next: where and why\npeople settle',26,'dim')],
   beats:[{say:'Storm HQ is set on the Coastal Plains: flat and humid land, which is why floods and hurricanes matter so much there.',do:'in hl @.3; hl hl @1.4; pop pin @.6; move pin 560 260 @.8 ~.7; in rp0 @1.5 ~.1; grow rp0 3.2 @1.5 ~1.4; out rp0 @2.2 ~.7; in rp1 @2 ~.1; grow rp1 3.2 @2 ~1.4; out rp1 @2.7 ~.7; float rc 6 2.6 30 @1 ~*; '+
      'in hu @3.4; by hu -110 -110 @3.4 ~3.4; spin hu -540 @3.4 ~3.4; out hu @6.6 ~.6; '+[0,1,2].map(i=>`in sg${i} @${(5.4+i*.2).toFixed(1)} ~.3; by sg${i} -50 -50 @${(5.4+i*.2).toFixed(1)} ~1.6; out sg${i} @${(6.8+i*.2).toFixed(1)} ~.5`).join('; ')+'; hl cp @6.6; pulse cp .02 2.4 @7.2 ~*'},
          {say:'Next you will see how each region\'s land shaped where and why people settled.',do:'in nxp; in nx; grow rp0 1 ~.05; in rp0 @.3 ~.1; grow rp0 3.2 @.3 ~1.4; out rp0 @1 ~.7; float rc 6 2.6 30 ~*; pulse nx .03 2.6 @1 ~*'}]}],
 check:[{q:'A region has mountains, desert and the city of El Paso. Which region is it?',c:['Mountains and Basins','Coastal Plains','Great Plains','North Central Plains'],why:'Mountains and desert are in the far west, where El Paso is.'},
        {q:'Traveling west from the Gulf, how does the land change?',c:['It gets higher and drier','It gets lower and wetter','It stays flat and rainy','It turns into rainforest'],why:'East Texas is low and rainy; West Texas is high and dry.'}]},

{id:'sv-settle',teks:'ss4.7',sub:'ss',title:'Follow the water',
 sum:'Cities grow by rivers, pushes and pulls move people, and people adapt to or change the land.',
 next:'Next: how geography shaped Texas history, from the first Texans on.',
 scenes:[
  {title:'Water first',bg:'map',els:[p('tx',TXO,'ink',{sw:4}),p('r1',(()=>{const a=txp(-99.5,30.3),b=txp(-98.5,29.42),d=txp(-97.0,28.3);return`M${a} L${b} L${d}`})(),'a2',{sw:5}),
    p('r2',(()=>{const a=txp(-99.4,31.6),b=txp(-97.74,30.27),d=txp(-96.0,28.7);return`M${a} L${b} L${d}`})(),'a2',{sw:5}),p('r3',(()=>{const a=txp(-95.8,29.9),b=txp(-95.37,29.76),d=txp(-94.9,29.5);return`M${a} L${b} L${d}`})(),'a2',{sw:5}),
    c('sa',...txp(-98.49,29.42),11,'acc'),r('salb',276,317,161,33,'rgba(7,18,28,.85)',{rx:10}),r('aulb',371,232,95,33,'rgba(7,18,28,.85)',{rx:10}),r('holb',567,249,117,33,'rgba(7,18,28,.85)',{rx:10}),t('sal',txp(-98.49,29.42)[0]-20,txp(-98.49,29.42)[1]+40,'San Antonio',24,'acc',{a:'e'}),c('au',...txp(-97.74,30.27),11,'acc'),t('aul',txp(-97.74,30.27)[0]-18,txp(-97.74,30.27)[1]-14,'Austin',24,'acc',{a:'e'}),
    c('ho',...txp(-95.37,29.76),11,'acc'),t('hol',txp(-95.37,29.76)[0]+14,txp(-95.37,29.76)[1]-16,'Houston',24,'acc',{a:'s'}),t('h',700,60,'Water = drinking, farming, travel',26,'a2')],
   beats:[{say:'Why do towns grow where they do? People settle where they can meet their needs.',do:'draw tx ~1.4'},
          {say:'Water comes first, for drinking, farming and travel. Follow the rivers, and you find the cities.',do:'pulse r1 .08 2 @2.7 ~*; pulse r2 .06 2.4 @2.7 ~*; pulse h .04 2.8 @2.7 ~*; '+'draw r1; draw r2 @.3; draw r3 @.6; in h @1; pop sa @1.6; in salb @1.6; in sal @1.6; pop au @2; in aulb @2; in aul @2; pop ho @2.4; in holb @2.4; in hol @2.4'+'; pulse ho .03 2.6 @2.9 ~*'}]},
  {title:'Push and pull',ph:[[40,0,'plh pl1'],[40,10,'pl2'],[-40,0,'psh ps1'],[-40,10,'ps2'],[0,16,'w']],els:[u('tn','house',480,280,1.3),l('pl',180,280,380,280,'good',{sw:10,ar:1}),l('ps',580,280,780,280,'bad',{sw:10,ar:1}),
    t('plh',180,180,'PULL in',36,'good'),t('pl1',180,370,'jobs · farmland',26),t('pl2',180,405,'oil · a port',26),t('psh',780,180,'PUSH away',36,'bad'),t('ps1',780,370,'drought · floods',26),t('ps2',780,405,'war · no work',26),t('w',480,490,'Pulls stronger? The town grows.',32,'acc')],
   beats:[{say:'People move because of pushes and pulls. A pull draws people in: jobs, cheap farmland, oil, or a port.',do:'float tn 4 2.2 @2.3 ~*; pulse pl1 .05 2.6 @2.3 ~*; '+'pop tn; draw pl @.6; in plh @.6; in pl1 @1.4; in pl2 @1.8'},
          {say:'A push sends people away: drought, floods, war, or no work.',do:'draw ps; in psh; in ps1 @.8; in ps2 @1.2'},
          {say:'When the pulls are stronger than the pushes, a town grows.',do:'pop w; grow tn 1.5 @.6'+'; float tn 4 2.6 @1.2 ~*'}]},
  {title:'A boomtown',bg:'sky',els:[p('pud','M330 438 Q480 414 630 438 Q480 462 330 438Z',null,{f:'#120e0a',px:480,py:438,sc0:.15}),u('oil','oil',480,330,2.2,'#c9b48a'),
    l('col',480,238,480,130,'#15110d',{sw:28}),u('crown','cloud',480,118,1.7,'#15110d'),
    ...[0,1,2,3,4,5,6,7].map(i=>c('dp'+i,480,120,[13,10,12,9,13,10,12,9][i],'#15110d',{s:'#6b5a3e',sw:2})),
    ...[0,1,2,3,4,5].map(i=>u('hs'+i,'house',140+i*136,470,.8)),t('y',226,84,'Spindletop, 1901',36,'acc'),t('ol',770,250,'OIL!',44,'acc')],
   beats:[{say:'In 1901, oil gushed out of the ground at Spindletop, near Beaumont.',do:'in y; pop oil @.4; draw col @1.2 ~.7; pop crown @1.8; pop ol @2; grow pud 1 @1.8 ~3; '+[0,1,2,3,4,5,6,7].map(i=>{const dx=(i%2?1:-1)*(60+(i>>1)*45);return`in dp${i} @${(1.9+i*.12).toFixed(2)} ~.1; move dp${i} ${480+dx*1.3} ${180+(i>>1)*16} @${(1.9+i*.12).toFixed(2)} ~.6; loop dp${i} ${dx>0?14:-14} 220 ${(1+(i%3)*.15).toFixed(2)} @${(2.5+i*.12).toFixed(2)} ~*`}).join('; ')+'; pulse crown .08 .7 @2 ~*'},
          {say:'Almost overnight, thousands of people rushed in for jobs, and the town boomed.',do:seq('pop',ids('hs',6),.25,0)+'; '+[0,1,2,3,4,5,6,7].map(i=>{const dx=(i%2?1:-1)*(60+(i>>1)*45);return`loop dp${i} ${dx>0?14:-14} 220 ${(1+(i%3)*.15).toFixed(2)} ~*`}).join('; ')+'; pulse crown .08 .7 ~*; float hs5 4 2.6 @1.8 ~*; float hs0 4 2.3 @2 ~*'}]},
  {title:'Adapt or change the land',stack:0,bg:'sky',els:[g('stilt',250,330,[l('s1',-30,30,-30,110,'#7a5233',{sw:8}),l('s2',30,30,30,110,'#7a5233',{sw:8}),u('h',  'house',0,0,1.4)]),r('wt',100,400,330,140,'rgba(31,79,122,.85)',{rx:0}),{k:'g',id:'wvg',x:0,y:0,clip:[100,384,330,30],kids:[p('wv','M100 400 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0','#9fd3ff',{sw:4})]},
    r('dam',640,250,40,190,'#9aa0a8',{rx:2}),r('lake',480,300,160,140,'#1f4f7a',{rx:0,sc0:.45}),r('riv',680,405,220,35,'#1f4f7a',{rx:0}),...[0,1,2].map(i=>c('fl'+i,700+i*70,422,5,'#9fd3ff')),t('dl',660,232,'dam',24),t('ll',560,370,'lake',24),t('a',265,90,'ADAPT: houses on stilts',30,'acc'),t('m',700,90,'MODIFY: dams, seawalls',30,'a2'),t('nx',700,515,'Next: geography in Texas history',26,'dim')],
   beats:[{say:'People adapt to the land, like building houses up on stilts near the coast so floodwater passes under.',do:'in a; pop stilt @.4; in wt @1.2; in wvg @1.2; by wt 0 -14 @2 ~1.6; by wvg 0 -14 @2 ~1.6; float wt 6 2.6 @3.6 ~*; float wvg 6 2.6 @3.6 ~*; float wv 0 2 20 @1.2 ~*'},
          {say:'Or they modify the land: dams make lakes for drinking water, and the Galveston seawall holds back storm waves.',do:'in m; pop dam @.6; in dl @.8; in lake @1; in ll @1.2; in riv @1.2; grow lake 1 @1.2 ~2.4; float wt 6 2.6 ~*; float wvg 6 2.6 ~*; float wv 0 2 20 ~*; '+[0,1,2].map(i=>`in fl${i} @${(1.6+i*.2).toFixed(1)} ~.3; loop fl${i} 60 0 1.6 @${(1.6+i*.2).toFixed(1)} ~*`).join('; ')},
          {say:'Next you will explain how geography shaped Texas history, from the first Texans to today\'s big cities.',do:'float stilt 4 2.4 @0.5 ~*; pulse lake .04 2.8 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*; by wt 0 -10 @.5 ~2; by wt 0 10 @3 ~2; by wvg 0 -10 @.5 ~2; by wvg 0 10 @3 ~2; float wv 0 2 20 ~*; '+[0,1,2].map(i=>`loop fl${i} 60 0 1.6 ~*`).join('; ')}]}],
 check:[{q:'Why did most big Texas cities grow near rivers or the coast?',c:['Water for drinking, farming and travel','Rivers keep cities cool in summer','Laws said cities must be near water','Mountains are always near rivers'],why:'Water meets needs: drinking, farming and transportation.'},
        {q:'Oil was found at Spindletop in 1901 and people rushed in. Oil was a:',c:['Pull','Push','Drought','Seawall'],why:'Oil meant jobs, which pulled people to the area.'}]},

{id:'sv-first',teks:'ss4.1',sub:'ss',title:'The first Texans: land decides life',st:'The first Texans',
 sum:'Caddo farmers, Karankawa fishers, Apache and Comanche buffalo hunters and Jumano traders each fit their land.',
 next:'Next: what happened when Spanish explorers arrived.',
 scenes:[
  {title:'East Texas farmers',els:[...[0,1,2].map(i=>c('sk'+i,300,195,9+i*3,'rgba(210,214,222,.55)')),u('gh','grasshouse',300,290,2.4),u('cn1','corn',540,320,1.4),u('cn2','corn',620,330,1.3),u('cn3','corn',700,320,1.4),t('h',480,90,'Caddo: farmers in the rainy east',38,'acc'),t('w',480,470,'taysha = friend → Tejas → Texas',32,'a2')],
   beats:[{say:'Long before Europeans arrived, many American Indian groups lived in Texas. Where they lived decided how they lived.',do:'pulse h .05 2.4 @2.1 ~*; '+'in h @1.6'},
          {say:'In rainy East Texas, the Caddo farmed corn, beans and squash, so they stayed in one place and built tall, round grass houses.',do:'in sk0 @2.3 ~.3; in sk1 @2.8 ~.3; in sk2 @3.3 ~.3; loop sk0 8 -70 2.4 @2.3 ~*; loop sk1 8 -70 2.4 @2.8 ~*; loop sk2 8 -70 2.4 @3.3 ~*; float cn1 2 1.8 6 @2.3 ~*; float cn2 2 2.1 -6 @2.3 ~*; float cn3 2 1.9 6 @2.3 ~*; '+'pop gh; '+seq('pop',['cn1','cn2','cn3'],.3,1.2)},
          {say:'Their word for friend, taysha, was written by the Spanish as Tejas. That word became Texas.',do:'in sk0 @0.0 ~.3; in sk1 @0.5 ~.3; in sk2 @1.0 ~.3; loop sk0 8 -70 2.4 @0.0 ~*; loop sk1 8 -70 2.4 @0.5 ~*; loop sk2 8 -70 2.4 @1.0 ~*; float cn1 2 1.8 6 @0.0 ~*; float cn2 2 2.1 -6 @0.0 ~*; float cn3 2 1.9 6 @0.0 ~*; '+'in w; hl w @1'+'; pulse w .03 2.6 @1.8 ~*'}]},
  {title:'Gulf Coast fishers',els:[r('sea',0,330,960,210,'#1f4f7a',{rx:0}),...[0,1,2].map(i=>u('fi'+i,'fish',300+i*170,420+(i%2)*40,1.2)),p('cano','M330 320 Q480 360 630 320 Z',null,{f:'#7a5233'}),t('h',480,90,'Karankawa: fishers on the coast',38,'acc'),t('m',480,200,'moved with the seasons to follow food',30,'a2')],
   beats:[{say:'On the Gulf Coast, the Karankawa fished and gathered shellfish from canoes.',do:'in h; pop cano @.6; '+seq('pop',['fi0','fi1','fi2'],.3,1)},
          {say:'They were nomads: they moved with the seasons to follow their food.',do:'in m; '+[0,1,2].map(i=>`by fi${i} 120 0 @${(.4+i*.2).toFixed(1)} ~1.6`).join('; ')+'; float fi2 4 2.6 @2.4 ~*'}]},
  {title:'Plains buffalo hunters',bg:'sky',els:[...[0,1,2].map(i=>u('bf'+i,'buffalo',180+i*160,410,1.2)),u('tp','tipi',760,390,1.6),t('h',480,90,'Apache, later Comanche: buffalo hunters',36,'acc'),t('m',480,170,'food · clothing · tipis you can carry',30,'a2'),t('hz',480,230,'Horses from the Spanish made hunters fast',28,'dim')],
   beats:[{say:'On the plains, the Apache, and later the Comanche, hunted buffalo.',do:'in h; '+seq('pop',['bf0','bf1','bf2'],.3,.6)+'; '+[0,1,2].map(i=>`by bf${i} 60 0 @${(1.6+i*.2).toFixed(1)} ~1.4`).join('; ')},
          {say:'Buffalo gave them food, clothing, and tipis they could fold up and carry. Later, horses brought by the Spanish made the hunters fast.',do:'float tp 4 2.4 @3.1 ~*; pulse hz .04 2.8 @3.1 ~*; '+'in m; pop tp @.8; in hz @2.6'+'; pulse hz .03 2.6 @3.1 ~*'}]},
  {title:'Each group fit its land',bg:'map',els:[p('tx',TXO,'ink',{sw:4}),t('c',...txp(-95.8,31.9),'Caddo',28,'#8fc46a'),t('k',690,372,'Karankawa',26,'#6fa8dc'),t('a',196,104,'Apache,\nComanche',26,'#e3c75a'),l('al',274,128,316,152,'#e3c75a',{sw:3}),r('jb',190,216,120,36,'rgba(7,18,28,.85)',{rx:10}),t('j',250,244,'Jumano',26,'#d9925b'),u('tg','crate',340,250,1.3),
    t('s',300,462,'Farmers stayed put.',26,'acc'),t('s2',680,462,'Hunters and fishers moved.',26,'acc'),t('nx',480,515,'Next: Spanish explorers arrive',28,'dim')],
   beats:[{say:'In the dry west, the Jumano farmed near rivers and traded goods between groups.',do:'pulse j .08 2 @1.2 ~*; pulse a .05 2.6 @1.2 ~*; pulse s2 .04 2.8 @1.2 ~*; '+'draw tx ~1; in jb @.6; in j @.6; pop tg @1.2; move tg 500 250 @1.6 ~2; move tg 340 250 @3.8 ~2'},
          {say:'So, farmers stayed put, while hunters and fishers moved. Each group fit its own land.',do:'pulse j .08 2 @0.0 ~*; pulse a .05 2.6 @0.0 ~*; pulse s2 .04 2.8 @0.0 ~*; '+'out tg ~.4; in c; in k @.3; in a @.6; draw al @.6; in s @1.2; in s2 @1.8'},
          {say:'Next, you will see what happened when Spanish explorers arrived and met these groups.',do:'pulse j .08 2 @0.5 ~*; pulse a .05 2.6 @0.5 ~*; pulse s2 .04 2.8 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'Why did the Caddo stay in one place?',c:['They were farmers in rainy East Texas','They hunted buffalo','They fished on the coast','They lived in the desert'],why:'Farming needs you to stay and tend the crops, and East Texas had the rain for it.'},
        {q:'Which group followed buffalo across the plains?',c:['The Comanche','The Caddo','The Karankawa','The Jumano'],why:'The Apache and later the Comanche were buffalo hunters on the plains.'}]},

{id:'sv-missions',teks:'ss4.2',sub:'ss',title:'Explorers and missions',
 sum:'Gold, glory and God brought explorers; Spain answered France with missions and presidios.',
 next:'Next: Mexico, and the Texas Revolution.',
 scenes:[
  {title:'Why they came',els:[r('sea',0,300,960,240,'#1f4f7a',{rx:0}),u('sh','ship',150,290,1.6),t('g1',210,130,'GOLD',44,'acc'),t('g2',480,130,'GLORY',44,'a3'),t('g3',750,130,'GOD',44,'a2'),
    t('d1',210,190,'riches',28),t('d2',480,190,'power for the king',28),t('d3',750,190,'spread religion',28)],
   beats:[{say:'Europeans sailed to Texas for three reasons: gold, glory and God.',do:'pop sh; by sh 560 0 @.4 ~4; '+seq('pop',['g1','g2','g3'],.5,1)+'; float sh 5 2.6 @4.4 ~*'},
          {say:'Gold means riches. Glory means power for their king. God means spreading their religion, Christianity.',do:'in d1; hl g1; in d2 @1.2; hl g2 @1.2; in d3 @2.6; hl g3 @2.6; float sh 5 2.6 ~*; float g1 5 2.4 @3.2 ~*; float g2 5 2.2 @3.6 ~*; float g3 5 2.6 @4 ~*'}]},
  {title:'Three explorers',els:[l('tl',100,300,860,300,'ink',{sw:5}),...[[165,'1528','Cabeza de Vaca','shipwrecked,\nwrote it down'],[480,'1540s','Coronado','hunted for\ngold cities'],[795,'1685','La Salle','French fort\non the coast']].flatMap(([x,y,n,d],i)=>[
      c('dt'+i,x,300,12,'acc'),t('yr'+i,x,260,y,34,'acc'),t('nm'+i,x,360,n,30),t('ds'+i,x,400,d,26,'dim')])],
   beats:[{say:'In 1528, Cabeza de Vaca was shipwrecked on the Texas coast. He lived among American Indians and later wrote about the land.',do:'pulse ds0 .05 2.4 @2.3 ~*; pulse dt0 .3 1.2 @2.3 ~*; '+'draw tl ~1.2; pop dt0 @1; in yr0 @1; in nm0 @1.4; in ds0 @1.8'},
          {say:'Coronado marched across the plains hunting for cities of gold. He found none.',do:'pop dt1; in yr1; in nm1 @.4; in ds1 @.8'},
          {say:'Then in 1685, a Frenchman named La Salle built a fort on the Texas coast.',do:'pop dt2; in yr2; in nm2 @.4; in ds2 @.8'+'; pulse ds2 .03 2.6 @1.3 ~*'}]},
  {title:'Spain answers',bg:'sky',els:[u('ms','mission',300,380,2.2),u('ft','fort',680,380,2),t('l1',300,500,'MISSION = church',34,'acc'),t('l2',680,500,'PRESIDIO = fort',34,'a3'),t('w',480,90,'Spain worried France would take Texas',32,'acc'),t('sa',480,150,'San Antonio began in 1718',30,'a2')],
   beats:[{say:'Spain worried that France would take Texas. So Spain built missions and presidios to hold the land.',do:'in w; pop ms @1.4; pop ft @1.8'},
          {say:'A mission was a church community. Missions also taught Native people the Spanish language and religion. A presidio was a fort with soldiers to protect it.',do:'in l1; hl ms @1; in l2 @4.4; hl ft @4.8'},
          {say:'San Antonio began in 1718 with a mission and a presidio beside the river.',do:'in sa; hl ms @.8; hl ft @1'+'; float ft 4 2.6 @1.8 ~*'}]},
  {title:'Remember it',bg:'sky',els:[u('ms','mission',300,340,1.8),u('ft','fort',700,350,1.7),t('a',300,500,'Mission → church',38,'acc'),t('b',700,500,'Presidio → fort',38,'a3'),
    ...[0,1,2,3].map(i=>l('fr'+i,40,392+i*14,170,392+i*14,'good',{sw:6})),u('sol','person',850,430,.7,'a3'),r('ws',420,380,70,50,'#a07a52',{rx:3}),t('wsl',455,372,'workshop',22,'ink'),
    t('nx',480,80,'Next: Mexico and the Texas Revolution',30,'dim'),r('sab',180,106,600,36,'rgba(7,18,28,.6)',{rx:18}),t('sa',480,130,'Some of these buildings still stand in San Antonio.',24,'a2')],
   beats:[{say:'Mission means church. Presidio means fort.',do:'pop ms; in a @.4; pop ft @1.2; in b @1.6; pop sol @2; float sol 0 4 40 @2.4 ~*'},
          {say:'Missions also had farms and workshops, and some of their buildings still stand in San Antonio today.',do:seq('draw',ids('fr',4),.3,.2)+'; pop ws @1.4; in wsl @1.6; in sab @2.3; in sa @2.4; hl ms @2.8'},
          {say:'Next you will learn how Mexico ruled Texas, and how Texans fought for independence.',do:'float ms 4 2.4 @0.5 ~*; float ft 4 2.8 @0.5 ~*; '+'in nx; pulse ms .03 2.4 @.4 ~*'}]}],
 check:[{q:'What was a presidio?',c:['A fort with soldiers','A church community','A ship','A farm'],why:'A presidio was a fort. A mission was the church community it protected.'},
        {q:'Why did Spain build missions and presidios in Texas?',c:['To keep France from claiming Texas','To find cities of gold','To start the Texas Revolution','To trade with England'],why:'After La Salle\'s French fort, Spain put people on the land to hold it.'}]}
];
})();

self.KIDS=self.KIDS||{};self.KIDS.storm={key:'storm',name:'Captain',game:'Storm HQ',folder:'stormhq',prefix:'HQ1-',coin:'coins',pro:'he',
  TEKS:window.HQ_TEKS||[],SUBJECTS:window.HQ_SUBJECTS||{},MULT:window.HQ_MULT||{},
  MISSIONS:(window.HQ_MISSIONS||[]).concat(window.HQ_FOCUS_MISSIONS||[]),
  FOCUS:(window.HQ_FOCUS_MISSIONS||[]).filter(m=>m.focus).map(m=>m.id).concat(window.HQ_FOCUS_EXTRA||[]),
  LESSONS:window.HQ_LESSONS||{},SCHOOL:window.HQ_SCHOOL||null,
  PRE:window.HQ_PREREQ||null,TASKS:window.HQ_TASKS||[],WORDS:window.HQ_ASSESS_WORDS||{},
  BANKS:Object.assign({},window.HQ_BANKS||{},window.HQ_TX_BANKS||{},window.HQ_SPACE_BANK?{space:window.HQ_SPACE_BANK}:{}),
  PASSAGES:Object.assign({},window.HQ_PASSAGES||{},window.HQ_LIBRARY_PASSAGES||{},window.HQ_TEST_PASSAGES||{}),
  QITEMS:window.HQ_QITEMS||[],GUIDES:window.HQ_GUIDES||{},
  VIDEOS:window.HQ_VIDEOS||[],VTHEME:window.HQ_VIDEO_THEME||null,BREAKS:window.HQ_BREAKS||[],GEN:(function(){const fmt=n=>Number(n).toLocaleString('en-US');
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function opts(ans,cands,f){const set=[];const add=v=>{if(v==null)return;const k=f?f(v):String(v);if(!set.includes(k)&&set.length<4)set.push(k)};
  add(ans);for(const c of cands)add(c);let g=1;while(set.length<4&&g<40){add(typeof ans==='number'?ans+g*(g%2?1:-1)*(ans>50?10:1):null);g++}
  return set}
let _hs=null;function HS(k,h){_hs=[k,h];return 0}
function mc(q,ans,cands,teks,why,f,art){const k=f?f(ans):String(ans);const c=opts(ans,cands,f);const o={q,c,a:0,teks,why,art,key:k};if(_hs){o.k=_hs[0];o.h=_hs[1];_hs=null}return o}
const PLACES=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
function parts(n){const s=String(n);return s.split('').map((d,i)=>+d*10**(s.length-1-i)).filter(Boolean)}
const GEN={
  place(lv){
    const t=pick(['value','round','compare']);
    if(t==='value'){let n,s,pos,d;do{n=ri(10**(3+lv),10**(4+lv)-1);s=String(n);pos=ri(0,s.length-1);d=s[pos]}while(d==='0'||s.split(d).length!==2);
      const p=s.length-1-pos,v=+d*10**p;
      return HS('place.value',[`Find the ${d} in ${fmt(n)}. Count its place starting from the right.`,`From the right the places go ones, tens, hundreds, thousands, ten thousands and on. The ${d} sits in the ${PLACES[p]} place.`,`A digit is worth the digit times its place. What is ${d} × ${fmt(10**p)}?`]),mc(`In ${fmt(n)}, what is the value of the ${d}?`,v,[+d*10**(p+1),p>0?+d*10**(p-1):+d*10**(p+2),+d],'m4.2',`The ${d} is in the ${['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'][p]} place, so it is worth ${fmt(v)}.`,fmt)}
    if(t==='round'){const n=ri(10**(2+lv),10**(3+lv)-1),place=pick(lv>1?[100,1000]:[10,100]);const r=Math.round(n/place)*place,down=Math.floor(n/place)*place,up=Math.ceil(n/place)*place;
      return HS('place.round',[`You are rounding to the nearest ${fmt(place)}. ${fmt(n)} sits between ${fmt(down)} and ${fmt(down+place)}.`,`Halfway between those two is ${fmt(down+place/2)}.`,`Is ${fmt(n)} below the halfway number (round down) or at it or above it (round up)?`]),mc(`The radar says the storm is ${fmt(n)} meters away. Round to the nearest ${fmt(place)}.`,r,[r===down?up:down,Math.round(n/(place*10))*place*10,Math.round(n/(place/10||1))*(place/10||1)],'m4.2',`Look at the digit to the right of the ${fmt(place)}s place: 5 or more rounds up, 4 or less rounds down. ${fmt(n)} rounds to ${fmt(r)}.`,fmt)}
    const base=ri(10**(2+lv),10**(3+lv)-1);const arr=shuffle([base,base+ri(1,9)*10**(lv),base-ri(1,9)*10**(lv-1>0?lv-1:0),+String(base).split('').reverse().join('')]).filter((v,i,a)=>v>0&&a.indexOf(v)===i);
    const mx=Math.max(...arr);for(let d=1;arr.length<4&&d<60;d++){const v=mx-d*7;if(v>0&&!arr.includes(v))arr.push(v)}
    return HS('place.compare',[`Line the numbers up by place value. A number with more digits is bigger.`,`If the digit counts match, compare the first digit on the left. If those match too, move one place to the right.`,`Stop at the first place where the digits are different. The bigger digit there wins.`]),mc('Which storm is farthest away (the greatest number of meters)?',mx,arr.filter(v=>v!==mx),'m4.2',`Compare from the left: the biggest place value wins. ${fmt(mx)} is the greatest.`,v=>fmt(v)+' m')},
  mult(lv){let a,b;if(lv===1){a=ri(12,99);b=ri(3,9)}else if(lv===2){a=ri(120,4999);b=ri(3,9)}else{a=ri(12,89);b=ri(12,49)}
    const p=a*b,ctx=pick([`The truck burns ${fmt(a)} ounces of fuel each mile. How many ounces for ${b} miles?`,`Each storm kit has ${fmt(a)} supplies. How many supplies are in ${b} kits?`,`A radar scan takes ${fmt(a)} seconds. How many seconds do ${b} scans take?`]);
    return HS('mult.'+lv,b<10?[`Break ${fmt(a)} into its place values: ${parts(a).map(fmt).join(' + ')}.`,`Multiply each part by ${b}: ${parts(a).map(x=>`${fmt(x)} × ${b} = ${fmt(x*b)}`).join('; ')}.`,`Now add the partial products: ${parts(a).map(x=>fmt(x*b)).join(' + ')} = ?`]:b%10===0?[`${b} is ${b/10} tens. First find ${a} × ${b/10} = ${fmt(a*b/10)}.`,`Then multiply by 10: every digit moves one place to the left.`,`So what is ${fmt(a*b/10)} with a zero on the end?`]:[`Break ${b} into ${Math.floor(b/10)*10} and ${b%10}.`,`${a} × ${Math.floor(b/10)*10} = ${fmt(a*Math.floor(b/10)*10)}, and ${a} × ${b%10} = ${fmt(a*(b%10))}.`,`Add the two parts: ${fmt(a*Math.floor(b/10)*10)} + ${fmt(a*(b%10))} = ?`]),mc(ctx+` (${fmt(a)} × ${fmt(b)})`,p,[p+10,p-10>0?p-10:p+100,a*(b+1),a*(b-1),p+100],'m4.4d',`${fmt(a)} × ${fmt(b)} = ${fmt(p)}. Break it apart: ${b<10?`${fmt(a)} × ${b} by place value`:`${a} × ${Math.floor(b/10)*10} + ${a} × ${b%10}`}.`,fmt)},
  word(lv){const t=pick(['speed','share','trips','teams','kits']);
    if(t==='speed'){const s=ri(4,9)*10+ri(0,9),h=ri(3,lv+6);return HS('word.speed',[`Every hour the truck goes ${s} miles. ${h} hours is ${h} equal groups of ${s}.`,`Equal groups means multiply: ${s} × ${h}.`,s%10?`Break ${s} apart: ${s-s%10} × ${h} = ${(s-s%10)*h}, and ${s%10} × ${h} = ${(s%10)*h}. Add those two.`:`${s/10} × ${h} = ${s/10*h}, so ${s} × ${h} is that many tens.`]),mc(`The chase truck drives ${s} miles each hour. How far does it go in ${h} hours?`,s*h,[s+h,s*(h-1),s*h+10],'m4.4h',`Miles each hour × hours: ${s} × ${h} = ${s*h} miles.`,v=>fmt(v)+' miles')}
    if(t==='share'){const k=ri(3,lv+6),q=ri(6,12+lv*6);return HS('word.share',[`"Shared equally" means divide.`,`Write it as ${k*q} ÷ ${k}.`,`Think of the multiplication fact: ${k} × ? = ${k*q}.`]),mc(`${k*q} sandbags are shared equally among ${k} shelters. How many sandbags does each shelter get?`,q,[q+1,q-1,k*q-k,k],'m4.4h',`Share equally means divide: ${k*q} ÷ ${k} = ${q}.`,v=>fmt(v))}
    if(t==='trips'){const v=ri(4,8),n=v*ri(2,5)+ri(1,v-1),need=Math.ceil(n/v);return HS('word.trips',[`Each trip carries ${v} kids, so divide: ${n} ÷ ${v}.`,`${v} × ${Math.floor(n/v)} = ${v*Math.floor(n/v)}, so ${Math.floor(n/v)} full trips carry ${v*Math.floor(n/v)} kids.`,`${n} − ${v*Math.floor(n/v)} = ${n%v} ${n%v===1?'kid is':'kids are'} still waiting. Do they need a ride too?`]),mc(`The rescue van holds ${v} kids. ${n} kids need a ride to the shelter. How many trips does the van need?`,need,[need-1,n%v,need+1,need+2],'m4.4h',`${n} ÷ ${v} = ${Math.floor(n/v)} R${n%v}. The leftover ${n%v===1?'kid still needs':n%v+' kids still need'} a ride, so ${need} trips.`,x=>fmt(x)+(x===1?' trip':' trips'))}
    if(t==='teams'){const TM=x=>x+(x===1?' team':' teams'),k=ri(3,6),q=ri(3,8),r=ri(1,k-1),n=k*q+r;return HS('word.teams',[`Divide ${n} by ${k} to make teams of ${k}.`,`Find the biggest multiple of ${k} that fits in ${n}: ${k} × ${q} = ${k*q}.`,`The chasers who do not fit are left over: ${n} − ${k*q} = ?`]),mc(`${n} chasers split into teams of ${k}. How many full teams are there, and how many chasers are left over?`,`${TM(q)}, ${r} left over`,[`${TM(q+1)}, 0 left over`,k-r!==r?`${TM(q)}, ${k-r} left over`:`${TM(q-1)}, ${r+k} left over`,`${TM(r)}, ${q} left over`],'m4.4h',`${n} ÷ ${k} = ${q} R${r}: ${q} full teams and ${r} left over.`)}
    const a=ri(6,lv>1?48:24),b=ri(4,lv>1?25:9);return HS('word.kits',[`${b} shelters each get ${a} blankets. Equal groups means multiply: ${a} × ${b}.`,a>=10&&a%10?`Break ${a} apart: ${a-a%10} × ${b} = ${(a-a%10)*b}, and ${a%10} × ${b} = ${(a%10)*b}.`:b>=10&&b%10?`Break ${b} apart: ${a} × ${b-b%10} = ${a*(b-b%10)}, and ${a} × ${b%10} = ${a*(b%10)}.`:`Skip count by ${a}, ${b} times, or use the fact you know.`,`Put the parts together to get the total.`]),mc(`Each shelter gets ${a} blankets. How many blankets do ${b} shelters need?`,a*b,[a+b,a*b+a,a*b-b],'m4.4h',`${a} × ${b} = ${a*b} blankets.`,v=>fmt(v))},
  frac(lv){const t=pick(lv===1?['equiv','add','compare']:['equiv','add','compare','compare']);
    const bar=(n,d,col)=>{const w=240,cw=w/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?col:'#0b141c'}" stroke="#a8bccf" stroke-width="2"/>`;return`<svg width="244" height="38" viewBox="0 0 244 38">${s}</svg>`};
    if(t==='equiv'){const d=pick([2,3,4,5]),n=ri(1,d-1),k=pick([2,3,4]);return HS('frac.equiv',[`Equal fractions name the same amount with different-size pieces.`,`Look at the bottom numbers: ${d} became ${d*k}, because ${d} × ${k} = ${d*k}.`,`Do the same thing to the top: ${n} × ${k} = ?`]),mc(`Rain gauges: ${n}/${d} = ?/${d*k}`,n*k,[n+k,n*k+1,d*k-n*k===n*k?n*k+2:d*k-n*k,n],'m4.3',`Multiply the top and bottom by the same number: ${n}×${k} / ${d}×${k} = ${n*k}/${d*k}.`,v=>v+'/'+(d*k),`<div>${bar(n,d,'#6fa8ff')}<br>${bar(0,d*k,'#35c2b4')}</div>`)}
    if(t==='add'){const d=pick([4,5,6,8,10,12]),a=ri(1,d-2),b=ri(1,d-a-1);return HS('frac.add',[`Both fractions have the same bottom number (${d}), so the pieces are the same size.`,`You have ${a} pieces, then ${b} more pieces of the same size. How many pieces is that in all?`,`The pieces did not change size. So what happens to the bottom number: does it change or stay?`]),mc(`The gauge had ${a}/${d} inch of rain. Then ${b}/${d} inch more fell. How much rain in all?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a+b+1}/${d}`,`${Math.abs(a-b)||1}/${d}`],'m4.3',`Same denominator: add the tops and keep the bottom. ${a}/${d} + ${b}/${d} = ${a+b}/${d}.`,null,bar(a+b,d,'#6fa8ff'))}
    let n1,d1,n2,d2;if(lv===1){d1=d2=pick([4,6,8]);n1=ri(1,d1-1);do{n2=ri(1,d2-1)}while(n2===n1)}else if(lv===2){n1=n2=ri(1,3);d1=pick([4,5,6]);do{d2=pick([3,4,5,6,8])}while(d2===d1||n1>=Math.min(d1,d2))}else{d1=pick([2,4]);d2=8;n1=ri(1,d1-1);do{n2=ri(1,7)}while(n2*d1===n1*d2)}
    const big=n1/d1>n2/d2?`${n1}/${d1}`:`${n2}/${d2}`,small=big===`${n1}/${d1}`?`${n2}/${d2}`:`${n1}/${d1}`;
    return HS('frac.compare.'+(d1===d2?'d':n1===n2?'n':'x'),d1===d2?[`The bottom numbers match (${d1}), so the pieces are the same size.`,`Compare the top numbers: ${n1} pieces or ${n2} pieces? More pieces is more.`]:n1===n2?[`The top numbers match: both have ${n1} piece${n1>1?'s':''}.`,`A smaller bottom number means BIGGER pieces. Which is cut into fewer pieces: ${d1} or ${d2}?`]:[`Make the bottom numbers match. ${d1} × ${8/d1} = 8, so change ${n1}/${d1} into eighths.`,`${n1} × ${8/d1} = ${n1*8/d1}, so ${n1}/${d1} is the same as ${n1*8/d1}/8.`,`Now compare ${n1*8/d1}/8 and ${n2}/8. More pieces is more.`]),mc(`Which rain gauge has MORE rain: ${n1}/${d1} or ${n2}/${d2}?`,big,[small,'They are the same'],'m4.3',`Picture the bars: ${big} fills more of the gauge.${d1===d2?' Same size pieces, so more pieces is more.':n1===n2?' Same number of pieces, so the bigger pieces (smaller bottom number) win.':''}`,null,`<div>${bar(n1,d1,'#6fa8ff')}<br>${bar(n2,d2,'#35c2b4')}</div>`)},
  area(lv){const l=ri(3,lv*4+5),w=ri(2,lv*2+4);const rect=`<svg width="260" height="160" viewBox="0 0 260 160"><rect x="40" y="20" width="${Math.min(200,l*14)}" height="${Math.min(110,w*14)}" fill="#35c2b4" opacity=".3" stroke="#35c2b4" stroke-width="3"/><text x="${40+Math.min(200,l*14)/2}" y="14" fill="#eef4fb" font-size="15" text-anchor="middle">${l} ft</text><text x="30" y="${20+Math.min(110,w*14)/2+5}" fill="#eef4fb" font-size="15" text-anchor="end">${w} ft</text></svg>`;
    const t=pick(lv===1?['area','perim']:['area','perim','missing']);
    if(t==='area')return HS('area.area',[`Area is the space inside. Picture the floor covered in 1-foot squares.`,`There are ${w} rows with ${l} squares in each row.`,`Area = length × width. What is ${l} × ${w}?`]),mc(`The storm shelter floor is ${l} feet long and ${w} feet wide. What is its area?`,l*w,[2*(l+w),l+w,l*w+l],'m4.5',`Area = length × width = ${l} × ${w} = ${l*w} square feet.`,v=>v+' square feet',rect);
    if(t==='perim')return HS('area.perim',[`Perimeter is the distance all the way around the outside.`,`A rectangle has two long sides and two short sides: ${l}, ${w}, ${l} and ${w}.`,`Shortcut: ${l} + ${w} = ${l+w}, and there are two of those.`]),mc(`How much fence goes all the way around a ${l}-foot by ${w}-foot shelter yard? (perimeter)`,2*(l+w),[l*w,l+w,2*l+w],'m4.5',`Perimeter adds all four sides: ${l}+${w}+${l}+${w} = ${2*(l+w)} feet.`,v=>v+' feet',rect);
    return HS('area.missing',[`Area = length × width, so ${l*w} = ${l} × ?`,`Undo the multiplying with division: ${l*w} ÷ ${l}.`,`Think: ${l} times what number makes ${l*w}?`]),mc(`A shelter floor has an area of ${l*w} square feet. One side is ${l} feet long. How long is the other side?`,w,[l*w-l,w+1,l,l+w,w+2,2*l],'m4.5',`Area ÷ length = width: ${l*w} ÷ ${l} = ${w} feet.`,v=>v+' feet')},
  pPlace3(){const t=pick(['value','round','compare']);
    if(t==='value'){let n,s,pos,d;do{n=ri(1000,9999);s=String(n);pos=ri(0,3);d=s[pos]}while(d==='0'||s.split(d).length!==2);const p=3-pos,v=+d*10**p;
      return HS('p.value',[`Find the ${d} in ${fmt(n)}.`,`Count places from the right: ones, tens, hundreds, thousands. The ${d} is in the ${PLACES[p]} place.`,`What is ${d} × ${fmt(10**p)}?`]),mc(`In ${fmt(n)}, what is the value of the ${d}?`,v,[+d*10**((p+1)%4),+d*10**((p+2)%4),+d*10**((p+3)%4)],'p3.2',`The ${d} is in the ${PLACES[p]} place, so it is worth ${fmt(v)}.`,fmt)}
    if(t==='round'){const place=pick([10,100]);let n;do{n=ri(101,989)}while(n%place===0);const down=Math.floor(n/place)*place,up=down+place,r=Math.round(n/place)*place;
      return HS('p.round',[`${n} is between ${down} and ${up}.`,`Halfway between them is ${down+place/2}.`,`Is ${n} less than ${down+place/2} (round down), or ${down+place/2} or more (round up)?`]),mc(`Round ${n} to the nearest ${place}.`,r,[r===down?up:down,r===down?down-place:up+place,n],'p3.2',`${n} is between ${down} and ${up}. Halfway is ${down+place/2}, so it rounds to ${r}.`,fmt)}
    let a=ri(1000,9999),b;do{b=a+pick([-1,1])*pick([1,10,100,1000])*ri(1,8)}while(b<1000||b>9999||b===a);const mx=Math.max(a,b),mn=Math.min(a,b);
    return HS('p.compare',[`Both numbers have 4 digits, so start at the thousands place.`,`Compare one place at a time, left to right, until the digits are different.`,`The number with the bigger digit in that place is greater.`]),mc(`Which number is greater: ${fmt(a)} or ${fmt(b)}?`,fmt(mx),[fmt(mn),'They are the same'],'p3.2',`Compare from the left. ${fmt(mx)} is greater than ${fmt(mn)}.`)},
  pAdd3(){if(Math.random()<.5){const a=ri(120,560),b=ri(115,430),H=n=>Math.floor(n/100)*100,T=n=>Math.floor(n%100/10)*10,O=n=>n%10;
      return HS('p.add',[`Add by place value. Hundreds: ${H(a)} + ${H(b)} = ${H(a)+H(b)}.`,`Tens: ${T(a)} + ${T(b)} = ${T(a)+T(b)}. Ones: ${O(a)} + ${O(b)} = ${O(a)+O(b)}.`,`Add the three sums: ${H(a)+H(b)} + ${T(a)+T(b)} + ${O(a)+O(b)} = ?`]),mc(`The team drove ${a} miles on Monday and ${b} miles on Tuesday. How many miles in all?`,a+b,[a+b+10,a+b-10,a+b+100],'p3.4a',`${a} + ${b} = ${a+b}.`,fmt)}
    const a=ri(300,950),b=ri(110,a-50),bh=Math.floor(b/100)*100,bt=Math.floor(b%100/10)*10,bo=b%10;
    const sh=[`Take away ${b} in parts: its hundreds${bt?', then its tens':''}${bo?', then its ones':''}.`];if(bt||bo)sh.push(`${a} − ${bh} = ${a-bh}.`);if(bt&&bo)sh.push(`${a-bh} − ${bt} = ${a-bh-bt}.`);
    sh.push(bo?`Now take away the last ${bo}: ${a-bh-bt} − ${bo} = ?`:bt?`Now take away the ${bt}: ${a-bh} − ${bt} = ?`:`${b} is all hundreds: ${a} − ${bh} = ?`);
    return HS('p.sub',sh),mc(`A shelter had ${a} water bottles. It gave out ${b}. How many are left?`,a-b,[a-b+10,a-b-10,a+b],'p3.4a',`${a} − ${b} = ${a-b}.`,fmt)},
  pFacts(){const a=ri(2,10),b=ri(2,10);
    return HS('p.facts',[`${a} × ${b} means ${a} groups of ${b}.`,`Use a fact you know: ${a-1} × ${b} = ${(a-1)*b}.`,`Add one more group of ${b}: ${(a-1)*b} + ${b} = ?`]),mc(`${a} × ${b} = ?`,a*b,[a*b+a,a*b-b,a+b,a*b+b],'m4.4f',`${a} × ${b} = ${a*b}.`,fmt)},
  pDivFacts(){const b=ri(2,10),q=ri(2,10);
    return HS('p.div',[`Division asks: how many groups of ${b} are in ${b*q}?`,`Turn it around into multiplication: ${b} × ? = ${b*q}.`,`Skip count by ${b} until you land on ${b*q}. Count your skips.`]),mc(`${b*q} ÷ ${b} = ?`,q,[q+1,q-1,b,q+2],'p3.4j',`${b} × ${q} = ${b*q}, so ${b*q} ÷ ${b} = ${q}.`,fmt)},
  pGroups(){const r=ri(2,9),c=ri(2,9);
    return HS('p.groups',[`Rows with the same number in each row are equal groups.`,`You can add ${c} again and again, ${r} times, or multiply ${r} × ${c}.`,`Start with ${r-1} row${r>2?'s':''}: ${r-1} × ${c} = ${(r-1)*c}. Then add one more row of ${c}.`]),mc(`A storm kit shelf has ${r} rows with ${c} flashlights in each row. How many flashlights are on the shelf?`,r*c,[r+c,r*c+c,r*c-r,r*c+1],'p3.4d',`${r} rows of ${c}: ${r} × ${c} = ${r*c}.`,fmt)},
  pWord3(){if(Math.random()<.5){const a=ri(2,9),b=ri(2,9);
      return HS('p.wordm',[`Each chaser has the same number of bottles: equal groups.`,`Equal groups means multiply: ${b} × ${a}.`,`Skip count by ${a}, ${b} times.`]),mc(`Each chaser carries ${a} water bottles. How many bottles do ${b} chasers carry?`,a*b,[a+b,a*b+a,a*b-b,a*b+2],'p3.4k',`${b} × ${a} = ${a*b} bottles.`,fmt)}
    const k=ri(2,9),q=ri(2,9);
    return HS('p.wordd',[`The radios are split into equal boxes: that is division.`,`Write it as ${k*q} ÷ ${k}.`,`Think: ${k} × ? = ${k*q}.`]),mc(`${k*q} radios are packed ${k} to a box. How many boxes are needed?`,q,[q+1,k*q-k,q-1,k],'p3.4k',`${k*q} ÷ ${k} = ${q} boxes.`,fmt)},
  pFrac3(){const t=pick(['name','compare','half']);
    const pbar=(n,d)=>{const cw=240/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?'#6fa8ff':'#0b141c'}" stroke="#a8bccf" stroke-width="2"/>`;return`<svg width="244" height="38" viewBox="0 0 244 38">${s}</svg>`};
    if(t==='name'){const d=pick([3,4,6,8]),n=ri(1,d-1);
      return HS('p.fname',[`Count ALL the equal pieces. That is the bottom number.`,`Count the FILLED pieces. That is the top number.`,`Write it as filled pieces over all pieces.`]),mc('What fraction of the rain gauge is filled?',`${n}/${d}`,[`${d-n===n?n+1:d-n}/${d}`,`${n}/${d+1}`,`${d}/${n}`],'p3.3',`${n} of the ${d} equal pieces are filled: ${n}/${d}.`,null,pbar(n,d))}
    if(t==='compare'){const d=pick([4,6,8]),n1=ri(1,d-1);let n2;do{n2=ri(1,d-1)}while(n2===n1);const big=Math.max(n1,n2),sm=Math.min(n1,n2);
      return HS('p.fcmp',[`The bottom numbers match (${d}), so the pieces are the same size.`,`Compare the top numbers: ${n1} pieces or ${n2} pieces? More pieces is more.`]),mc(`Which is MORE: ${n1}/${d} or ${n2}/${d}?`,`${big}/${d}`,[`${sm}/${d}`,'They are the same'],'p3.3',`Same-size pieces, so more pieces is more: ${big}/${d}.`,null,`<div>${pbar(n1,d)}<br>${pbar(n2,d)}</div>`)}
    const d=pick([4,6,8]);
    return HS('p.fhalf',[`1/2 means half of the pieces are filled.`,`This gauge has ${d} pieces in all.`,`Half of ${d} is ${d} ÷ 2. That many pieces are filled.`]),mc(`1/2 = ?/${d}`,d/2,[1,d/2+1,d-1],'p3.3',`Half of ${d} pieces is ${d/2} pieces, so 1/2 = ${d/2}/${d}.`,v=>v+'/'+d,`<div>${pbar(1,2)}<br>${pbar(0,d)}</div>`)},
  pArea3(){const l=ri(3,9),w=ri(2,6);
    if(Math.random()<.5)return HS('p.area',[`Area is how many squares cover the shape.`,`There are ${w} rows with ${l} squares in each row.`,`Rows × squares in a row: what is ${w} × ${l}?`]),mc(`A shelter rug is ${l} squares long and ${w} squares wide. How many squares cover the rug?`,l*w,[2*(l+w),l+w,l*w+l],'p3.6c',`${w} rows of ${l} squares: ${w} × ${l} = ${l*w} squares.`,v=>v+' squares');
    return HS('p.perim',[`The distance around is called the perimeter. Add every side.`,`The sides are ${l}, ${w}, ${l} and ${w} inches.`,`${l} + ${w} = ${l+w}. There are two of those.`]),mc(`A storm map is ${l} inches long and ${w} inches wide. What is the distance all the way around it?`,2*(l+w),[l*w,l+w,2*l+w],'p3.6c',`Add all four sides: ${l} + ${w} + ${l} + ${w} = ${2*(l+w)} inches.`,v=>v+' inches')}
};
Object.keys(GEN).forEach(g=>{const f=GEN[g];GEN[g]=lv=>{const q=f.call(GEN,lv||1);q.g=g;q.lv=lv||1;return q}});
return GEN})()};
})();
(function(){const window={};
window.HQ_TEKS = [
  // ---------- Math (Math 6 + Math Lab) ----------
  {id:'m6.3',  sub:'math', code:'6.2–6.3',  name:'Integers and rational numbers', when:[0,2], topic:'Fractions, decimals and integers'},
  {id:'m6.7',  sub:'math', code:'6.7A–D',   name:'Order of operations and equivalent expressions', when:[2,3], topic:'Expressions'},
  {id:'m6.9',  sub:'math', code:'6.9–6.10', name:'One-step equations and inequalities', when:[3,4], topic:'Equations and inequalities'},
  {id:'m6.6',  sub:'math', code:'6.6A–C',   name:'Independent and dependent quantities', when:[4,4], topic:'Equations and inequalities'},
  {id:'m6.4',  sub:'math', code:'6.4–6.5',  name:'Ratios, rates and percents', when:[5,6], topic:'Ratios, rates and percents'},
  {id:'m6.11', sub:'math', code:'6.11–6.13',name:'Coordinate plane and data', when:[6,6], topic:'Data and graphs'},
  {id:'m6.8',  sub:'math', code:'6.8A–D',   name:'Area of triangles, parallelograms and trapezoids', when:[6,7], topic:'Area and volume'},
  {id:'m6.14', sub:'math', code:'6.14A–H',  name:'Money smarts: banking, credit and college', when:[7,7], topic:'Money smarts'},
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
  {id:'mEq',    sub:'math', teks:'m6.9',  kind:'math', gen:'eq',    name:'Script Equations', blurb:'Solve one-step equations, like the ones on your class test'},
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
  {id:'sFinal', sub:'sci', teks:'s6.8c', kind:'bank', bank:'final',  name:'Fall Final Warm-up', blurb:'Waves, energy and circuits mixed, like the Fall Final'},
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
    {teks:'s6.8',q:'A ball at the top of a ramp has the most...',c:['Gravitational potential energy','Kinetic energy','Sound energy','Electrical energy'],why:'Height = stored (potential) energy. It becomes kinetic as the ball rolls.'},
    {teks:'s6.8',q:'The law of conservation of energy says energy...',c:['Is not created or destroyed, only transferred or transformed','Is used up and disappears','Can be made from nothing','Only exists in batteries'],why:'Energy changes form but the total stays the same.'},
    {teks:'s6.8',q:'A toaster changes electrical energy mostly into...',c:['Thermal energy','Sound energy','Chemical energy','Nuclear energy'],why:'That\'s a transformation: electrical to thermal.'},
    {teks:'s6.8',q:'Which makes a circuit work?',c:['A closed (complete) loop','An open switch','A broken wire','A plastic gap'],why:'Electricity needs a complete path. An open switch breaks the loop.'},
    {teks:'s6.8',q:'Which is a good conductor of electricity?',c:['Copper wire','Rubber','Plastic','Wood'],why:'Metals conduct. Rubber and plastic are insulators.'},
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

Object.assign(window.HQ_BANKS,{
  ssf1:[
    {q:'Which South American country borders the Caribbean Sea?',c:['Venezuela','Chile','Bolivia','Argentina'],why:'Venezuela\'s whole north coast is on the Caribbean (Colombia touches it too). Chile faces the Pacific, Argentina the Atlantic, and Bolivia has no coast at all.'},
    {q:'Which country connects Central and South America?',c:['Panama','Mexico','Cuba','Honduras'],why:'Panama is a narrow strip of land (an isthmus) that touches Costa Rica on one side and Colombia, in South America, on the other.'},
    {q:'Where is most of the Amazon Rainforest located?',c:['Brazil','Mexico','Argentina','Chile'],why:'About 60% of the Amazon is in Brazil. The rest spreads into neighbors like Peru and Colombia.'},
    {q:'What is deforestation?',c:['Cutting down or clearing large areas of forest','Planting new trees where a forest used to be','A flood that covers a forest','Animals leaving a forest for the winter'],why:'De- means remove, so deforestation removes forest, often for farms, ranches, logging or roads. Planting trees back is reforestation.'},
    {q:'What waterway connects the Atlantic and Pacific Oceans?',c:['The Panama Canal','The Mississippi River','The Amazon River','The Rio Grande'],why:'The Panama Canal, opened in 1914, lets ships cross Panama instead of sailing all the way around South America.'},
    {q:'Which bodies of water border Central America?',c:['The Pacific Ocean and the Caribbean Sea','The Indian Ocean and the Atlantic Ocean','The Arctic Ocean and the Gulf of Mexico','The Mediterranean Sea and the Red Sea'],why:'Central America has the Pacific Ocean on its west and south side and the Caribbean Sea on its east and north side.'},
    {q:'What is one negative effect of deforestation?',c:['Animals lose their habitats and soil washes away','More rainforest grows back each year','The air gets cleaner','More kinds of animals can live there'],why:'Without trees, animals lose their homes, rain washes the soil away (erosion), and less carbon dioxide gets soaked up.'},
    {q:'Why is the Panama Canal important to world trade?',c:['Ships save thousands of miles, time and money by not sailing around South America','It is the only way to cross the Atlantic Ocean','It brings fresh water to Mexico','It is the border between the U.S. and Canada'],why:'A shortcut means cheaper, faster shipping for goods traveling between the Atlantic and Pacific sides of the world.'},
    {q:'Which two countries share the island of Hispaniola?',c:['Haiti and the Dominican Republic','Cuba and Jamaica','Puerto Rico and Cuba','Haiti and Jamaica'],why:'Haiti is on the west side (French and Haitian Creole) and the Dominican Republic is on the east side (Spanish).'},
    {q:'How do tropical rainforests benefit Earth?',c:['They make oxygen, soak up carbon dioxide and are home to many kinds of living things','They make deserts grow bigger','They stop all earthquakes','They melt glaciers'],why:'Rainforest plants take in carbon dioxide and give off oxygen, and rainforests hold more kinds of plants and animals than any other land habitat.'}],
  ssf2:[
    {q:'What was exchanged during the Columbian Exchange?',c:['Plants, animals, people, ideas and diseases between the Americas and Europe, Africa and Asia','Only gold, between Spain and Portugal','Computers and phones between countries','Soldiers between the U.S. and Canada'],why:'After Columbus sailed in 1492, corn, potatoes and tomatoes went to Europe; horses, cattle and wheat came to the Americas; and diseases like smallpox hurt Native peoples badly.'},
    {q:'Why is Portuguese spoken in Brazil?',c:['Portugal colonized Brazil','Brazil\'s neighbors all speak Portuguese','Brazilians picked it in a vote in 1990','It was the language of the Amazon peoples'],why:'Portugal claimed and settled Brazil. Its neighbors were colonized by Spain and speak Spanish, so Brazil is the only Portuguese-speaking country in the Americas.'},
    {q:'What is culture?',c:['The way of life of a group: its language, beliefs, food, customs and arts','The weather in a region','Only the paintings in a museum','The type of government a country has'],why:'Culture is everything a group shares and passes on: what they eat, speak, believe, wear, celebrate and create.'},
    {q:'What is cultural diffusion?',c:['The spread of cultural traits, like foods, music or ideas, from one group to another','A group keeping its customs exactly the same forever','Moving to a new country to find a job','A map that shows languages'],why:'Example: tacos, K-pop and soccer spread around the world. Moving to a new country is migration, which can cause diffusion.'},
    {q:'What is a multicultural society?',c:['A society where people from many different cultures live together','A society where everyone has the same culture','A society with no culture at all','A society that only speaks one language'],why:'Multi- means many. The U.S. and Canada are multicultural: people of many backgrounds live, work and celebrate side by side.'},
    {q:'Which is an example of entertainment as culture?',c:['Cheering at a soccer game or dancing at a festival','Paying taxes','Voting for a mayor','Measuring rainfall'],why:'Sports, music, movies, dances and festivals are entertainment, and they show what a group enjoys and values.'},
    {q:'Which two holidays are celebrated by Christians?',c:['Christmas and Easter','Ramadan and Eid al-Fitr','Passover and Hanukkah','Diwali and Holi'],why:'Christmas celebrates the birth of Jesus and Easter his resurrection. Ramadan and Eid are Muslim, Passover and Hanukkah are Jewish, and Diwali and Holi are Hindu.'},
    {q:'What is monotheism?',c:['Belief in one God','Belief in many gods','Belief in no god','Belief that only nature has spirits'],why:'Mono- means one and theo means god. Belief in many gods is polytheism (poly- means many).'},
    {q:'What do Judaism, Christianity and Islam have in common?',c:['They all believe in one God and trace their roots to Abraham','They all began in India','They all believe in many gods','They all use the same holy book'],why:'All three are monotheistic and began in Southwest Asia. Their holy books differ: the Torah, the Bible and the Quran.'},
    {q:'Which group brought kindergarten and Christmas tree traditions to the U.S.?',c:['German immigrants','Irish immigrants','Chinese immigrants','Italian immigrants'],why:'Kindergarten is a German word ("children\'s garden"), and German immigrants made the Christmas tree popular in the U.S. in the 1800s.'}],
  ssf3:[
    {q:'Which country is located at 0° latitude and 80° W longitude?',c:['Ecuador','Mexico','Argentina','Cuba'],why:'0° latitude is the equator, and Ecuador is named for it (ecuador is Spanish for equator). 80° W lands on Ecuador\'s Pacific coast.'},
    {q:'Which continent is at 40° N and 100° W?',c:['North America','South America','Europe','Africa'],why:'North of the equator and west of the Prime Meridian points to North or South America. 40° N, 100° W is in the middle of the U.S., near Kansas and Nebraska.'},
    {q:'Which is an example of a pull factor?',c:['Better-paying jobs in another country','A war in your home country','A long drought ruining crops at home','Too few jobs where you live'],why:'A pull factor draws people TO a place. War, drought and few jobs push people AWAY, so those are push factors.'},
    {q:'What is a strait?',c:['A narrow waterway that connects two larger bodies of water','A narrow strip of land that connects two larger land areas','Land with water on three sides','The place where a river meets the sea'],why:'Example: the Strait of Magellan at the tip of South America. A narrow strip of LAND joining two bigger lands is an isthmus, like Panama.'},
    {q:'Which hemispheres contain most of North America?',c:['Northern and Western','Southern and Eastern','Northern and Eastern','Southern and Western'],why:'North America is north of the equator and west of the Prime Meridian.'},
    {q:'Which describes an urban area?',c:['A city, with many people and buildings close together','Farmland with few people and lots of open space','Neighborhoods of houses and yards just outside a city','A desert where nobody lives'],why:'Urban = city. Farmland is rural, and the neighborhoods just outside a city are suburban.'},
    {q:'What is a suburban area?',c:['A community of homes and businesses just outside a big city','The busy center of a big city','Farmland far from any city','An island in the ocean'],why:'Sub- means under or near, so a suburb is near a city. Many people live in a suburb and drive into the city for work.'},
    {q:'Why have major cities developed along North America\'s coasts?',c:['Ports make trade, shipping and fishing easier','Coasts are always colder','Laws do not allow cities inland','Mountains are only found on coasts'],why:'Ships carry goods in and out through ports, which brings jobs and people. New York, Los Angeles and Vancouver all grew as port cities.'}],
  ssf4:[
    {q:'Which industry is important to Central America\'s economy?',c:['Agriculture: farming crops like coffee and bananas','Car manufacturing','Drilling for oil in the Arctic','Space exploration'],why:'Rich volcanic soil and a warm climate make farming a big part of Central America\'s economy. Tourism matters a lot too.'},
    {q:'What type of economy does Cuba have?',c:['Command economy','Traditional economy','Free market economy','A mixed market like the U.S.'],why:'Since 1959, Cuba\'s communist government has owned and run most businesses and decided what gets made. It now allows some small private businesses.'},
    {q:'What does literacy rate measure?',c:['The percent of people who can read and write','How much money a country makes','How many people live in cities','How many books a country prints'],why:'Literacy = being able to read and write. A high literacy rate is a sign of good schools.'},
    {q:'Which product is a major agricultural export of Central America?',c:['Bananas','Maple syrup','Wool','Wheat'],why:'Bananas and coffee grow well in Central America\'s warm climate and are sold to countries like the U.S. Maple syrup comes from Canada.'},
    {q:'What does GDP per capita measure?',c:['The average value of goods and services a country produces per person in a year','How many people live in each square mile','The percent of people who can read','How many people move to a country each year'],why:'GDP is the value of everything a country produces in a year. Per capita means per person, so you divide it by the population. Higher usually means a higher standard of living.'},
    {q:'What type of government is ruled by a dictator?',c:['Dictatorship','Democracy','Constitutional monarchy','Republic'],why:'In a dictatorship, one person holds all the power and is not limited by laws or elections. It is a kind of unlimited government (an autocracy).'},
    {q:'Which is a characteristic of limited government?',c:['Leaders must follow a constitution and protect citizens\' rights','Leaders can do anything they want','One person makes every law','Citizens have no rights'],why:'In a limited government, even the leaders have to obey the law. The U.S. Constitution limits the government\'s power.'},
    {q:'How can U.S. citizens participate in government?',c:['By voting, serving on juries and contacting their representatives','By ignoring laws they do not like','They cannot: only the President takes part','By paying a king for permission'],why:'Citizens take part by voting, serving on juries, writing to leaders, going to public meetings and staying informed.'},
    {q:'What is a possible effect of unlimited government?',c:['Citizens can lose rights like free speech','Citizens get more power','Leaders must obey the constitution','Elections become more fair'],why:'When nothing limits the leaders, they can take away rights, jail people who disagree and skip fair elections.'},
    {q:'What government idea came from ancient Greece?',c:['Democracy','Communism','Feudalism','The Magna Carta'],why:'Democracy began in Athens about 2,500 years ago. Demos means people and kratos means power: power to the people. The Magna Carta came from England in 1215.'},
    {q:'What is global interdependence?',c:['Countries depending on each other for goods, resources and trade','Each country making everything it needs by itself','Countries refusing to trade with anyone','One country ruling the whole world'],why:'Example: your phone may use parts and minerals from many countries. No country has everything, so countries trade.'}],
  ssf5:[
    {q:'MAP 1 (told in words): The marked country is the largest in South America and covers almost half the continent. Which country is it?',c:['Brazil','Chile','Ecuador','Panama'],why:'Brazil is huge: about half of South America. It has most of the Amazon and speaks Portuguese.'},
    {q:'MAP 2 (told in words): The marked country is long and very thin and runs down the Pacific coast of South America, west of the Andes. Which country is it?',c:['Chile','Brazil','Venezuela','Paraguay'],why:'Chile is about 2,600 miles long but usually less than 150 miles wide, squeezed between the Andes and the Pacific.'},
    {q:'MAP 3 (told in words): The marked canal cuts across the narrowest part of Central America. Which country contains it?',c:['Panama','Mexico','Cuba','Colombia'],why:'The Panama Canal crosses Panama, the country that links Central and South America.'},
    {q:'MAP 4 (told in words): The marked country is the Central American country that borders Mexico and has coasts on both the Pacific Ocean and the Caribbean Sea. Which country is it?',c:['Guatemala','Belize','Costa Rica','Cuba'],why:'Guatemala sits just south of Mexico with coasts on both sides. Belize borders Mexico too but only touches the Caribbean, and Costa Rica is farther south.'},
    {q:'MAP 5 (told in words): The marked area covers the Amazon River\'s huge basin in northern South America. Which rainforest is it?',c:['The Amazon Rainforest','The Congo Rainforest','The Sahara','The Pampas'],why:'The Amazon is the world\'s largest tropical rainforest. The Congo Rainforest is in Africa, the Sahara is a desert, and the Pampas are grasslands in Argentina.'},
    {q:'Extra map practice: The marked country is on the northern coast of South America, right on the Caribbean Sea, east of Colombia. Which country is it?',c:['Venezuela','Peru','Uruguay','Bolivia'],why:'Venezuela\'s north coast faces the Caribbean. Peru is on the Pacific, Uruguay is on the Atlantic far to the south, and Bolivia has no coast.'},
    {q:'Extra map practice: The marked country is on South America\'s Pacific coast and the equator runs right through it. Which country is it?',c:['Ecuador','Argentina','Paraguay','Guyana'],why:'Ecuador is named for the equator. Argentina is far south, Paraguay has no coast, and Guyana is on the Atlantic side.'},
    {q:'Extra map practice: The marked island is the largest island in the Caribbean, about 90 miles south of Florida. Which country is it?',c:['Cuba','Jamaica','Haiti','Puerto Rico'],why:'Cuba is the biggest Caribbean island. Jamaica is a smaller island south of Cuba, and Haiti shares Hispaniola with the Dominican Republic.'}]
});
window.HQ_BANKS.ssfMix=[].concat(...['ssf1','ssf2','ssf3','ssf4','ssf5'].map(k=>window.HQ_BANKS[k]));
(function(){const at=window.HQ_MISSIONS.findIndex(m=>m.id==='worldtour');window.HQ_MISSIONS.splice(at<0?window.HQ_MISSIONS.length:at,0,
  {id:'ssF1', track:true, sub:'ss', teks:'ss.lat',  strikes:4, kind:'bank', bank:'ssf1', n:10, name:'Final Review 1: Latin America Land and Water', blurb:'Fall Final (Dec 16): Panama, the Amazon, deforestation, the canal, Hispaniola · all 10 questions'},
  {id:'ssF2', track:true, sub:'ss', teks:'ss.cult', strikes:4, kind:'bank', bank:'ssf2', n:10, name:'Final Review 2: Culture and Religion', blurb:'Fall Final (Dec 16): Columbian Exchange, cultural diffusion, monotheism, holidays · all 10 questions'},
  {id:'ssF3', track:true, sub:'ss', teks:'ss.geo',  kind:'bank', bank:'ssf3', n:8,  name:'Final Review 3: Maps and Where People Live', blurb:'Fall Final (Dec 16): latitude and longitude, straits, push and pull, urban and suburban · all 8 questions'},
  {id:'ssF4', track:true, sub:'ss', teks:'ss.gov',  strikes:4, kind:'bank', bank:'ssf4', n:11, name:'Final Review 4: Government and Economy', blurb:'Fall Final (Dec 16): Cuba\'s economy, GDP per capita, literacy, limited and unlimited government · all 11 questions'},
  {id:'ssF5', track:true, sub:'ss', teks:'ss.lat',  kind:'bank', bank:'ssf5', n:8,  name:'Final Review 5: Map Check', blurb:'Fall Final (Dec 16): the 5 map questions told in words, plus 3 extra · all 8 questions'},
  {id:'ssFMix', track:true,sub:'ss', teks:'ss.lat', strikes:4, kind:'bank', bank:'ssfMix', n:12, name:'Final Review Mix', blurb:'12 questions picked from all 44 · play it again for a fresh mix'})})();
Object.assign(window.HQ_BANKS,{
  scif1:[
    {q:'In a SOLID, the particles are...',c:['packed tightly and vibrating in place','far apart and moving fast','sliding past each other','not moving at all'],why:'Solid particles are locked close together in a pattern, but they still jiggle (vibrate) in place. Particles never stop moving completely.'},
    {q:'Which state of matter has a definite volume but takes the shape of its container?',c:['Liquid','Solid','Gas','None of them'],why:'A liquid keeps the same amount (volume) but flows to fit its container. A solid keeps its own shape, and a gas spreads out to fill the whole container.'},
    {q:'Gas particles...',c:['spread out to fill any container','keep a fixed shape','stay as close together as in a liquid','have the least energy of the three states'],why:'Gas particles are far apart and move fast in every direction, so a gas fills whatever container it is in. Gases have the MOST particle energy, not the least.'},
    {q:'When ice melts into water, the particles...',c:['gain energy and move more freely','lose energy and lock in place','turn into a new kind of particle','get bigger'],why:'Adding thermal energy makes the particles move faster until they slide past each other. They are still the same water molecules, so melting is a physical change.'},
    {q:'Which is a PURE SUBSTANCE?',c:['Table salt (sodium chloride)','A salad','Sand mixed with iron filings','Lemonade'],why:'A pure substance is one kind of matter all the way through: an element or a compound. Salt is the compound NaCl. The others are mixtures of different things.'},
    {q:'Salt water is a MIXTURE because...',c:['each part keeps its own properties and can be separated','the salt and water became a brand new substance','it is made of only one kind of atom','its parts can never be separated again'],why:'In a mixture each part keeps its own properties. Let the water evaporate and the salt is left behind, so it was never a new substance.'},
    {q:'How could you separate iron filings from sand?',c:['Use a magnet','Freeze it','Melt it','Add more sand'],why:'Iron is magnetic and sand is not, so a magnet pulls the iron out. Using a property like magnetism is a physical way to separate a mixture.'},
    {q:'A block has a mass of 40 g and a volume of 10 cm³. What is its density?',c:['4 g/cm³','400 g/cm³','30 g/cm³','0.25 g/cm³'],why:'Density = mass ÷ volume. 40 g ÷ 10 cm³ = 4 g/cm³. (Multiplying gives 400, and subtracting gives 30, which are the trap answers.)'},
    {q:'Water has a density of 1 g/cm³. Which object would SINK in water?',c:['A rock, 2.6 g/cm³','A cork, 0.24 g/cm³','A piece of wax, 0.9 g/cm³','An ice cube, 0.92 g/cm³'],why:'Things denser than water (more than 1 g/cm³) sink. Only the rock is more than 1. Cork, wax and ice are less dense, so they float.'},
    {q:'If you cut a clay block in half, its density...',c:['stays the same','is cut in half','doubles','becomes zero'],why:'Density belongs to the material. Cutting it in half halves the mass AND the volume, so mass ÷ volume stays the same.'},
    {q:'A metal has a mass of 54 g and a volume of 20 cm³. Which metal is it? (Aluminum 2.7 g/cm³, iron 7.9 g/cm³, copper 8.9 g/cm³)',c:['Aluminum','Iron','Copper','You cannot tell from density'],why:'54 ÷ 20 = 2.7 g/cm³, which matches aluminum. Each material has its own density, so density helps identify it.'}],
  scif2:[
    {q:'Where are most of the METALS on the periodic table?',c:['On the left side and in the middle','Only on the far right','Only in the top row','Only along the zigzag staircase line'],why:'Metals fill the left and middle. Nonmetals are on the right (plus hydrogen), and metalloids sit along the zigzag staircase between them.'},
    {q:'Metalloids, like silicon, ...',c:['have some properties of metals and some of nonmetals','are always gases','are the shiniest metals','can never carry electricity'],why:'Metalloids are in between. Silicon is shiny like a metal but brittle like a nonmetal, and it carries electricity only partly, which is why it is used in computer chips.'},
    {q:'A substance is dull, breaks easily (brittle) and does not conduct electricity. It is most likely a...',c:['nonmetal','metal','alloy','magnet'],why:'Dull, brittle and a poor conductor are nonmetal properties, like sulfur. Metals are shiny, bendable and good conductors.'},
    {q:'Copper is used for electrical wires because it is...',c:['a good conductor that can be pulled into wire (ductile)','brittle','a nonmetal','a gas at room temperature'],why:'Copper is a metal: it carries electricity well and can be stretched into thin wire without breaking.'},
    {q:'Which is a PHYSICAL change?',c:['Cutting paper into pieces','Burning wood','Baking a cake','Iron rusting'],why:'A physical change changes size, shape or state but it is still the same stuff. Cut paper is still paper. Burning, baking and rusting make new substances.'},
    {q:'A bike left out in the rain turns orange-brown and flaky. What happened?',c:['A chemical change: rust, a new substance, formed','A physical change: the metal melted','A physical change: water froze on it','Nothing changed; it just got dirty'],why:'Iron reacts with oxygen and water to make rust (iron oxide). A new substance with a new color means a chemical change.'},
    {q:'Mixing two clear liquids makes a cloudy solid that sinks to the bottom. That solid is called a...',c:['precipitate','solution','metalloid','mixture of gases'],why:'A solid that forms when two liquids are mixed is a precipitate. It is one of the signs that a chemical change happened.'},
    {q:'Baking soda and vinegar bubble when they are mixed. The bubbles are evidence of...',c:['a new gas forming in a chemical change','water boiling','a physical change of state','the liquids freezing'],why:'The fizz is carbon dioxide, a new gas made by the reaction. Nobody heated it, so it is not boiling.'},
    {q:'Which is NOT evidence of a chemical change?',c:['Ice melting into water','The mixture gets warm or cold on its own','A new color appears','Gas bubbles form when two things are mixed'],why:'Melting is only a change of state, so it is physical. A temperature change on its own, a new color and new gas are all signs of a chemical change.'},
    {q:'When water boils into steam, it is a PHYSICAL change because...',c:['it is still water (H₂O), just in a different state','a new substance is made','bubbles always mean a chemical change','it gives off light'],why:'Boiling bubbles are water vapor, still H₂O. Bubbles only point to a chemical change when a NEW gas forms, like when baking soda meets vinegar.'}],
  scif3:[
    {q:'Gravity is a force that...',c:['pulls objects toward each other, like you toward Earth','pushes objects apart','only works on heavy things','only works in space'],why:'Every object with mass pulls on every other one. Earth is so big that its pull is the one we feel. It acts on light things too.'},
    {q:'A magnet pulls a paper clip without touching it. This shows magnetism is a...',c:['non-contact force','contact force','kind of friction','normal force'],why:'Magnetism, gravity and electric forces act from a distance, so they are non-contact forces. Friction and pushes need touching.'},
    {q:'Which is a CONTACT force?',c:['Friction','Gravity','Magnetism','The electric pull of a rubbed balloon held near your hair'],why:'Friction only happens where two surfaces touch. The other three can pull without touching.'},
    {q:'A box is pushed right with 15 N, and friction pushes left with 15 N. The box...',c:['keeps the same motion, because the forces are balanced','speeds up to the right, because it is pushed','speeds up to the left, because of friction','slows down, because friction always wins'],why:'15 N right and 15 N left add to a net force of 0. Balanced forces do not change motion: a still box stays still, a moving one keeps its speed.'},
    {q:'Tug-of-war: Team A pulls left with 300 N and Team B pulls right with 250 N. What happens?',c:['The rope moves left, with a net force of 50 N','The rope moves right, with a net force of 550 N','Nothing, because the forces are balanced','The rope moves right, with a net force of 50 N'],why:'Opposite forces subtract: 300 − 250 = 50 N, toward the bigger pull, which is left. You only add forces that point the same way.'},
    {q:'When you jump, you push down on the ground. By Newton\'s third law...',c:['the ground pushes up on you with an equal force','the ground pulls you down harder','nothing pushes back','the ground pushes back with a smaller force'],why:'Forces come in pairs: equal in size and opposite in direction. The ground\'s push up on you is what lifts you.'},
    {q:'Why does a ball rolling on grass stop sooner than one rolling on a smooth floor?',c:['Grass makes more friction','Grass has less gravity','The smooth floor pushes the ball forward','Grass has no friction'],why:'Rough surfaces like grass rub more, so friction slows the ball faster. Gravity is the same on both.'},
    {q:'Force is measured in...',c:['newtons (N)','grams (g)','meters (m)','degrees (°)'],why:'The newton, named after Isaac Newton, is the unit of force. Grams measure mass and meters measure length.'},
    {q:'Which would make a soccer ball speed up the MOST?',c:['Kicking it with a bigger force','Kicking it with a smaller force','Pushing it equally from both sides','Rolling it onto rough grass'],why:'A bigger unbalanced force causes a bigger change in motion. Equal pushes from both sides are balanced, and rough grass adds friction, so neither speeds it up.'},
    {q:'A book rests on a table. Which two forces are balanced?',c:['Gravity pulling down and the table\'s normal force pushing up','Friction and magnetism','Gravity and friction','Your hand\'s push and gravity'],why:'Gravity pulls the book down and the table pushes back up with the same strength (the normal force), so the net force is 0 and the book stays put.'}],
  scif4:[
    {q:'Which one shows POTENTIAL (stored) energy?',c:['A stretched rubber band','A rolling bowling ball','A flying bird','Music coming from a speaker'],why:'A stretched rubber band stores elastic potential energy. The rolling ball and flying bird have kinetic energy (motion), and music is sound energy.'},
    {q:'Kinetic energy is the energy of...',c:['motion','position','stored chemicals','color'],why:'Anything moving has kinetic energy. Faster or heavier moving objects have more.'},
    {q:'Food and batteries store which kind of energy?',c:['Chemical energy','Kinetic energy','Sound energy','Elastic energy'],why:'Food and batteries hold energy in the bonds of their chemicals. Your body and a flashlight release it.'},
    {q:'A roller coaster car rolls down the first big hill. Its energy changes from...',c:['gravitational potential energy to kinetic energy','kinetic energy to gravitational potential energy','chemical energy to sound energy','light energy to chemical energy'],why:'High up, it stores gravitational potential energy. As it drops, that stored energy turns into motion (kinetic).'},
    {q:'Where does a roller coaster car have the MOST kinetic energy?',c:['At the bottom of the biggest hill','At the very top of the first hill','While it is stopped in the station','Halfway up a hill'],why:'It is moving fastest at the bottom, after the most potential energy has turned into motion.'},
    {q:'A flashlight changes energy in what order?',c:['chemical (battery) → electrical → light and thermal','light → chemical → sound','electrical → chemical → kinetic','thermal → sound → light'],why:'The battery\'s chemical energy becomes electrical energy in the wires, and the bulb turns it into light plus a little heat.'},
    {q:'In a food web, energy moves...',c:['from the Sun to plants, then to the animals that eat them','from animals back to the Sun','from decomposers to the Sun','straight from the Sun to meat-eaters'],why:'Plants capture sunlight and store it as chemical energy. Each animal gets energy by eating the plants or animals below it.'},
    {q:'Photosynthesis changes...',c:['light energy into chemical energy stored in sugar','chemical energy into light energy','sound energy into thermal energy','kinetic energy into elastic energy'],why:'Plants use sunlight to make sugar. The sugar holds the energy as chemical energy that the food web runs on.'},
    {q:'A bulb in a circuit will not light. What is the most likely reason?',c:['The circuit is open: there is a gap or the switch is off','The circuit is a complete loop','The wires are made of copper','The battery is connected at both ends'],why:'Electricity flows only around a closed, complete loop. A gap or an open switch breaks the path.'},
    {q:'A bouncing ball bounces a little lower each time. Where did the energy go?',c:['It changed into thermal energy and sound; it was not destroyed','It was destroyed','Gravity used it up','It turned into new matter'],why:'Energy is never created or destroyed, only changed. Each bounce turns some of it into heat and the sound of the bounce.'},
    {q:'When water gets hotter, its particles...',c:['move faster, with more kinetic energy','move slower, with less kinetic energy','stop moving','get bigger'],why:'Temperature tells how fast particles move on average. Hotter means faster particles with more kinetic energy. The particles themselves do not grow.'}],
  scif5:[
    {q:'A rope is shaken up and down, and the wave travels to the right. What kind of wave is it?',c:['Transverse','Longitudinal','A sound wave','It is not a wave'],why:'In a transverse wave the rope moves up and down, at a right angle to the way the wave travels.'},
    {q:'In a LONGITUDINAL wave, the particles move...',c:['back and forth in the same direction the wave travels','up and down at a right angle to the wave','in circles only','not at all'],why:'Longitudinal waves squeeze and stretch along the direction they travel, like a Slinky pushed and pulled. Sound works this way.'},
    {q:'Pushing and pulling a Slinky makes spots where the coils are squeezed together. These are called...',c:['compressions','crests','troughs','amplitudes'],why:'Squeezed spots are compressions and stretched spots are rarefactions. Crests and troughs are the high and low points of a transverse wave.'},
    {q:'The highest point of a transverse wave is the...',c:['crest','trough','compression','rarefaction'],why:'The top is the crest and the bottom is the trough.'},
    {q:'Wavelength is...',c:['the distance from one crest to the next crest','the height of the wave','how many waves pass each second','how fast the wave moves'],why:'Wavelength is one full wave, crest to crest. The height is amplitude, and waves per second is frequency.'},
    {q:'Which kind of wave NEEDS matter (a medium) to travel through?',c:['Sound','Sunlight','Radio waves','Microwaves'],why:'Sound is a mechanical wave, so it needs air, water or a solid. Light, radio waves and microwaves can cross empty space.'},
    {q:'Ocean waves move a floating ball up and down, but the ball does not ride the wave to shore. This shows waves carry...',c:['energy, not the matter itself','water from far away','the ball forward','sand to the beach'],why:'The water mostly bobs in place while the energy moves along. That is true of every wave.'},
    {q:'What is the FIRST step of the engineering design process?',c:['Define the problem: what needs to be solved?','Build the final product','Test the prototype','Share the results'],why:'Engineers start by defining the problem and its limits. Then they brainstorm, plan, build a prototype, test it, improve it and share.'},
    {q:'A team\'s delivery system breaks during testing. What should they do next?',c:['Find out why it failed, improve the design and test again','Start a totally new idea without learning why it broke','Change the test so the design passes','Call it finished, since it almost worked'],why:'Testing is meant to find problems. Engineers improve the design and test again, over and over.'},
    {q:'In an experiment, the variable you change on purpose is the...',c:['independent variable','dependent variable','control group','constant'],why:'You change the independent variable and measure the dependent variable. Constants are kept the same every time.'},
    {q:'A chemical splashes into your eye during a lab. What should you do?',c:['Tell the teacher and rinse at the eyewash station right away','Rinse it at the sink after you finish the lab','Rub it gently with a paper towel','Wait to see if it starts to hurt'],why:'Rinse right away at the eyewash station and tell the teacher. Waiting lets the chemical do more harm, and rubbing can make it worse.'}]
});
window.HQ_BANKS.scifMix=[].concat(...['scif1','scif2','scif3','scif4','scif5'].map(k=>window.HQ_BANKS[k]));
(function(){const at=window.HQ_MISSIONS.findIndex(m=>m.id==='sFinal');window.HQ_MISSIONS.splice(at<0?window.HQ_MISSIONS.length:at,0,
  {id:'sciF1', track:true, sub:'sci', teks:'s6.6',  strikes:4, kind:'bank', bank:'scif1', n:11, name:'Science Final Review 1: Matter and Density', blurb:'Fall Final (Dec 17): solids, liquids and gases, pure substances and mixtures, density · all 11 questions'},
  {id:'sciF2', track:true, sub:'sci', teks:'s6.6',  strikes:4, kind:'bank', bank:'scif2', n:10, name:'Science Final Review 2: Elements and Changes', blurb:'Fall Final (Dec 17): metals, nonmetals and metalloids, physical and chemical changes · all 10 questions'},
  {id:'sciF3', track:true, sub:'sci', teks:'s6.7',  strikes:4, kind:'bank', bank:'scif3', n:10, name:'Science Final Review 3: Forces', blurb:'Fall Final (Dec 17): gravity, friction, magnets, net force, Newton\'s third law · all 10 questions'},
  {id:'sciF4', track:true, sub:'sci', teks:'s6.8',  strikes:4, kind:'bank', bank:'scif4', n:11, name:'Science Final Review 4: Energy', blurb:'Fall Final (Dec 17): potential and kinetic energy, energy changes, circuits, food webs, temperature · all 11 questions'},
  {id:'sciF5', track:true, sub:'sci', teks:'s6.8c', strikes:4, kind:'bank', bank:'scif5', n:11, name:'Science Final Review 5: Waves and Engineering', blurb:'Fall Final (Dec 17): transverse and longitudinal waves, the design process, lab safety · all 11 questions'},
  {id:'sciFMix', track:true,sub:'sci', teks:'s6.6', strikes:4, kind:'bank', bank:'scifMix', n:12, name:'Science Final Review Mix', blurb:'12 questions picked from all 53 · play it again for a fresh mix'})})();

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
    "text": "Up is warmer, down is colder. −8° is colder than −3°, so −8 < −3."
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
    "text": "Thinking −5 is bigger than −1 because 5 is bigger than 1. On the negative side, bigger digits mean smaller numbers."
   }
  ],
  "example": {
   "q": "Order from least to greatest: 2, −5, 0, −1",
   "steps": [
    "Place them on a number line.",
    "Leftmost is smallest: −5.",
    "Then −1, then 0, then 2."
   ],
   "answer": "Answer: −5, −1, 0, 2"
  },
  "why": {
   "now": "Integer adding, subtracting and comparing show up in every Math 6 unit this year.",
   "later": "In 7th grade and algebra, negative numbers are everywhere: slopes, equations, graphs below the x-axis.",
   "life": "Bank balances that go below zero, temperatures, golf scores under par, and floors below ground in a building."
  },
  "check": [
   {
    "q": "Which is greater: −7 or −2?",
    "c": [
     "−2",
     "−7",
     "They are equal"
    ],
    "why": "−2 is closer to zero, so it is farther right."
   },
   {
    "q": "What is the absolute value of −9?",
    "c": [
     "9",
     "−9",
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
    "text": "You walk along the hallway (x) before you climb the stairs (y). (3, −2): right 3, down 2."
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

window.HQ_PREREQ = {
  skills: {
    'p5.3':  {code:'5.2B, 5.3K', name:'Comparing and adding decimals', gen:'pDec5', sub:'math'},
    'p5.3f': {code:'5.3I, 5.3J, 5.3L', name:'Multiplying and dividing with fractions', gen:'pFracMD5', sub:'math'},
    'p5.4f': {code:'5.4E–F', name:'Order of operations with parentheses', gen:'pOps5', sub:'math'},
    'p5.4b': {code:'5.4B',   name:'Finding the unknown number in an equation', gen:'pUnknown5', sub:'math'},
    'p4.3':  {code:'4.3C',   name:'Equivalent fractions and simplest form', gen:'pEquiv5', sub:'math'},
    'p5.4c': {code:'5.4C–D', name:'Number patterns: y = ax and y = x + a', gen:'pPattern5', sub:'math'},
    'p5.4h': {code:'5.4H',   name:'Area and perimeter of rectangles', gen:'pRect5', sub:'math'},
    'p5.8':  {code:'5.8A–C', name:'Graphing points in the first quadrant', gen:'pCoord5', sub:'math'},
    'p5.9':  {code:'5.9A–C', name:'Bar graphs, dot plots and stem-and-leaf plots', gen:null, sub:'math'},
    'p5.10': {code:'5.10A–F', name:'Income, taxes and ways to pay', gen:null, sub:'math'}
  },
  own: {},
  map: {
    'm6.3':  {pre:['p5.3','p5.3f']},
    'm6.7':  {pre:['p5.4f']},
    'm6.9':  {pre:['p5.4b','m6.7','m6.3']},
    'm6.4':  {pre:['p4.3','p5.4c']},
    'm6.8':  {pre:['p5.4h','m6.7']},
    'm6.6':  {pre:['p5.4c','p5.8']},
    'm6.11': {pre:['p5.8','p5.9','m6.3']},
    'm6.14': {pre:['p5.10','m6.4']}
  }
};

window.HQ_ASSESS_WORDS = {
  theme: 'stage',
  coin: 'Spotlight Gems',
  parents: 'Mom or Dad',
  wingTitle: 'Check yourself',
  wingSub: 'A warm-up check before a unit, a dress rehearsal of what you have cleared, and one big showcase task. None of them lock anything.',
  ready: 'Warm-up check',
  readySub: 'A few quick questions on the skills this unit builds on. It tells you if you are ready or if a warm-up would help. You can start the unit either way.',
  readyYes: 'You are ready for the stage!',
  readyNo: 'A quick warm-up will help',
  readyGo: 'Go to the missions',
  bench: 'Dress rehearsal',
  benchSub: 'A mix of questions from every skill you have cleared in this wing. It runs like a test: no hints, no strikes, and nothing is lost if you miss.',
  task: 'Showcase task',
  taskSub: 'One real problem in parts, the kind a stage manager really solves. Take your time and use your scratch pad and tools.',
  prac: 'Practice',
  pracSub: 'First the skill underneath, then the skill itself. Hints and examples are open the whole time.',
  autoNote: 'Your HQ picked this to help with a skill that was tricky.',
  rateQ: 'How do you feel about this one?',
  got: "I've got it", almost: 'Almost', help: 'Need help',
  helpBtn: 'Help me solve this', exBtn: 'Show an example', withHelp: 'with help',
  pay: {ready: 10, bench: 4, prac: 4, task: 10},
  passPct: 80, lowPct: 60, maxAuto: 2,
  bank: {
    'm6.9': [
      {q: 'The total cost was $72 for 6 tickets that all cost the same. Which equation gives p, the price of one ticket?', c: ['6p = 72', 'p + 6 = 72', 'p ÷ 6 = 72', '72p = 6'], why: 'Tickets × price = total, so 6p = 72.'},
      {q: 'A number x plus 15 equals 42. What is x?', num: 27, pre: 'x =', why: 'x + 15 = 42, so x = 42 − 15 = 27.'},
      {q: 'The crew needs at least 20 props. It has 12. Which inequality shows p, how many more props it needs?', c: ['12 + p ≥ 20', '12 + p ≤ 20', '12 + p > 20', 'p − 12 ≥ 20'], why: '"At least 20" means 20 or more: 12 + p ≥ 20.'}
    ],
    'm6.4': [
      {q: 'Stage fog uses 3 cups of water for every 2 cups of fog juice. With 12 cups of water, how many cups of fog juice are needed?', num: 8, post: 'cups', why: '12 ÷ 3 = 4 groups, and 4 × 2 = 8 cups.'},
      {q: '30 is what percent of 120?', num: 25, post: '%', why: '30 ÷ 120 = 0.25, which is 25%.'},
      {q: 'The tour van goes 150 miles in 3 hours at a steady speed. How many miles does it go in 5 hours?', num: 250, post: 'miles', why: '150 ÷ 3 = 50 miles each hour, and 50 × 5 = 250.'}
    ],
    'm6.3': [
      {q: 'The temperature outside the theater was −6°F. It rose 10 degrees. What is the temperature now, in °F?', num: 4, post: '°F', why: '−6 + 10 = 4.'},
      {q: 'Which list is in order from least to greatest?', c: ['−5, −2, 0, 3', '−2, −5, 0, 3', '0, −2, 3, −5', '3, 0, −2, −5'], why: 'On a number line −5 is farthest left, then −2, then 0, then 3.'},
      {q: 'Each costume needs 2.5 yards of ribbon. How many yards do 4 costumes need?', num: 10, post: 'yards', why: '2.5 × 4 = 10.'}
    ],
    'm6.7': [
      {q: 'What is the value of 3 + 4 × (6 − 1)?', num: 23, why: 'Parentheses first: 6 − 1 = 5. Then multiply: 4 × 5 = 20. Then add: 3 + 20 = 23.'},
      {q: 'Which expression is equivalent to 3(x + 4)?', c: ['3x + 12', '3x + 4', 'x + 12', '7x'], why: 'Multiply both parts by 3: 3 × x and 3 × 4.'}
    ],
    'm6.8': [
      {q: 'A triangle flag has a base of 10 inches and a height of 7 inches. What is its area, in square inches?', num: 35, post: 'square inches', why: '½ × 10 × 7 = 35.'},
      {q: 'A parallelogram has an area of 48 square feet and a base of 8 feet. What is its height, in feet?', num: 6, post: 'feet', why: 'Area = base × height, so height = 48 ÷ 8 = 6.'}
    ],
    'm6.11': [
      {q: 'The quiz scores were 7, 9, 4, 9 and 6. What is the median score?', num: 7, why: 'In order: 4, 6, 7, 9, 9. The middle one is 7.'},
      {q: 'Which point is in Quadrant II?', c: ['(−3, 5)', '(3, 5)', '(−3, −5)', '(3, −5)'], why: 'Quadrant II is left and up: x is negative and y is positive.'}
    ],
    'm6.6': [
      {q: 'A ticket costs $9. The total cost c depends on the number of tickets t. Which equation shows this?', c: ['c = 9t', 't = 9c', 'c = t + 9', 'c = 9 − t'], why: 'Each ticket adds $9, so the cost is 9 times the number of tickets.'}
    ]
  }
};
window.HQ_TOOLS_SET = {
  theme: 'stage',
  tools: ['line', 'tiles', 'graph', 'ratio'],
  neg: true, quad: 4,
  title: 'Math tools',
  sub: 'Tools you can touch. Build it, see it, then answer.'
};
window.HQ_TASKS = [
  {id: 'tOpening', sub: 'math', teks: ['m6.4', 'm6.9', 'm6.3', 'm6.8'], name: 'Opening Night Budget',
   scene: 'The drama club is putting on its spring show, and you are the stage manager. The budget is yours. Here is what you know:',
   facts: ['The theater has 240 seats. Every ticket costs $8.', 'For every 2 student tickets sold, the club sells 3 adult tickets.', 'Costumes cost $410. Lumber for the set costs $230.', 'The backdrop is a triangle 16 feet wide and 9 feet tall.', 'One can of paint covers 40 square feet.'],
   parts: [
     {teks: 'm6.4', q: 'Opening night sells 75% of the 240 seats. How many tickets is that?', c: ['180 tickets', '60 tickets', '165 tickets', '200 tickets'], why: '75% is three fourths. 240 ÷ 4 = 60, and 3 × 60 = 180.'},
     {teks: 'm6.4', q: 'Student tickets to adult tickets are 2 : 3. Out of 180 tickets, how many are adult tickets?', c: ['108 adult tickets', '72 adult tickets', '120 adult tickets', '60 adult tickets'], why: '2 + 3 = 5 equal parts. 180 ÷ 5 = 36 in each part, and adults are 3 parts: 3 × 36 = 108.'},
     {teks: 'm6.9', q: 'The costumes and the lumber must be paid for with ticket money. Which equation gives t, the number of $8 tickets that covers both?', c: ['8t = 640', 't + 8 = 640', 't ÷ 8 = 640', '640t = 8'], why: 'The costs are 410 + 230 = 640 dollars. Price × tickets = total, so 8t = 640.'},
     {teks: 'm6.9', q: 'Solve 8t = 640. How many tickets pay for the costumes and the lumber? Type the number.', num: 80, post: 'tickets', why: 'Divide both sides by 8: t = 640 ÷ 8 = 80.'},
     {teks: 'm6.3', q: 'Opening night sold 180 tickets at $8 each. After paying the $640, how much money is left?', c: ['$800', '$1,440', '$640', '$2,080'], why: '180 × 8 = 1,440 dollars came in. 1,440 − 640 = 800 dollars are left.'},
     {teks: 'm6.8', q: 'The triangle backdrop is 16 feet wide and 9 feet tall. One can of paint covers 40 square feet. How many cans must you buy to paint it?', c: ['2 cans', '1 can', '3 cans', '4 cans'], why: 'Area = ½ × 16 × 9 = 72 square feet. One can covers only 40, so you need 2 cans (80 square feet).'}
   ],
   reflect: {q: 'Which part made you think the hardest?', c: ['The 75% of the seats', 'Splitting 180 in the ratio 2 : 3', 'Writing the equation', 'Finding what was left', 'The paint for the triangle'], write: 'How did you check one of your answers? (You can skip this.)'}},
  {id: 'tCostume', sub: 'math', teks: ['m6.4', 'm6.3', 'm6.9'], name: 'Costume Shop Order',
   scene: 'You run the costume shop for the winter play, and the fabric order is due today. Here is what you know:',
   facts: ['Fabric costs $6 a yard.', 'Each cape needs 2.5 yards of fabric. The play needs 12 capes.', 'The fabric budget is $200.', 'A pack of 8 buttons costs $3.20.', 'The store gives the drama club 10% off the fabric.'],
   parts: [
     {teks: 'm6.4', q: 'A pack of 8 buttons costs $3.20. What does one button cost? Type the amount in dollars.', num: 0.4, pre: '$', why: 'A unit rate is the cost of one: 3.20 ÷ 8 = 0.40 dollars.'},
     {teks: 'm6.3', q: 'Each cape needs 2.5 yards of fabric. How many yards do 12 capes need?', c: ['30 yards', '14.5 yards', '24 yards', '36 yards'], why: '2.5 × 12 = 30. (2 × 12 = 24 and half of 12 is 6.)'},
     {teks: 'm6.9', q: 'The budget is $200 and fabric costs $6 a yard. Before the discount, which inequality shows y, the yards of fabric the $200 budget can pay for?', c: ['6y ≤ 200', '6y ≥ 200', 'y + 6 ≤ 200', 'y ≤ 200 − 6'], why: 'Price × yards is the cost, and the cost must be $200 or less: 6y ≤ 200.'},
     {teks: 'm6.3', q: 'You order 30 yards at $6 a yard. How many dollars does the fabric cost before the discount?', num: 180, pre: '$', why: '30 × 6 = 180 dollars.'},
     {teks: 'm6.4', q: 'The store takes 10% off the $180. How many dollars is the discount?', num: 18, pre: '$', why: '10% is one tenth. 180 ÷ 10 = 18 dollars.'},
     {teks: 'm6.3', q: 'After the discount, how much of the $200 budget is left?', c: ['$38', '$20', '$2', '$162'], why: 'The fabric costs 180 − 18 = 162 dollars. 200 − 162 = 38 dollars are left.'}
   ],
   reflect: {q: 'Which part made you think the hardest?', c: ['The cost of one button', 'The yards for 12 capes', 'Writing the inequality', 'The 10% discount', 'What was left'], write: 'How did you check one of your answers? (You can skip this.)'}},
  {id: 'tTour', sub: 'math', teks: ['m6.11', 'm6.4', 'm6.3', 'm6.8', 'm6.9'], name: 'Tour Bus Map',
   scene: 'The show is going on tour, and you plan the trip on a map grid. Here is what you know:',
   facts: ['On the map, the theater is at (−3, 2) and the hotel is at (5, 2). Each square is 10 miles.', 'The bus uses 1 gallon of gas for every 8 miles.', 'At 6 a.m. it is −4°F. By noon it is 11 degrees warmer.', 'The stage floor at the new theater is a parallelogram: base 14 feet, height 9 feet.', 'Rehearsals ran 45, 50, 40, 65 and 55 minutes.', 'Hotel rooms cost $75 each. The tour has $600 for rooms.'],
   parts: [
     {teks: 'm6.11', q: 'The theater is at (−3, 2) and the hotel is at (5, 2). How many squares apart are they?', num: 8, post: 'squares', why: 'They are on the same line across (y = 2). From −3 to 5 is 5 − (−3) = 8 squares.'},
     {teks: 'm6.4', q: 'Each square is 10 miles, so the trip is 80 miles. The bus uses 1 gallon for every 8 miles. How many gallons does the trip take?', num: 10, post: 'gallons', why: '80 ÷ 8 = 10 gallons.'},
     {teks: 'm6.3', q: 'At 6 a.m. it is −4°F. By noon it is 11 degrees warmer. What is the temperature at noon?', c: ['7°F', '−15°F', '15°F', '−7°F'], why: 'Start at −4 and go up 11: −4 + 11 = 7.'},
     {teks: 'm6.8', q: 'The stage floor is a parallelogram with a base of 14 feet and a height of 9 feet. What is its area, in square feet?', num: 126, post: 'square feet', why: 'Area of a parallelogram = base × height = 14 × 9 = 126.'},
     {teks: 'm6.11', q: 'Rehearsals ran 45, 50, 40, 65 and 55 minutes. What is the median?', c: ['50 minutes', '51 minutes', '25 minutes', '40 minutes'], why: 'In order: 40, 45, 50, 55, 65. The middle number is 50. (51 is the mean and 25 is the range.)'},
     {teks: 'm6.9', q: 'Rooms cost $75 each and the tour has $600 for rooms. Solve 75r = 600. How many rooms can the tour book?', num: 8, post: 'rooms', why: 'Divide both sides by 75: r = 600 ÷ 75 = 8.'}
   ],
   reflect: {q: 'Which part made you think the hardest?', c: ['The distance on the grid', 'The gallons of gas', 'The temperature at noon', 'The area of the stage', 'The median', 'The hotel rooms'], write: 'How did you check one of your answers? (You can skip this.)'}}
];

(function(){
const mountain={vb:[600,300],
  bg:`<rect x="6" y="6" width="588" height="288" rx="14" fill="none" stroke="#ffd166" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>
   <path d="M30 250 H170 L320 62 L470 230 H580" fill="none" stroke="#ffd166" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><text x="26" y="36" class="qt-lab" font-size="20">Plot diagram</text>`,
  regions:[{id:'expo',name:'Exposition: characters, setting and the situation',rect:[30,214,140,62],at:[100,270]},
    {id:'rise',name:'Rising action: the conflict builds',poly:[[176,262],[332,72],[304,46],[150,238]],at:[232,156]},
    {id:'climax',name:'Climax: the turning point, where the conflict is most intense',circle:[320,62,34],at:[320,62]},
    {id:'fall',name:'Falling action: the results of the climax',poly:[[322,82],[350,54],[492,214],[462,244]],at:[407,150]},
    {id:'end',name:'Resolution: the conflict is settled',rect:[470,196,110,80],at:[528,264]}]};
const script={vb:[560,330],
  bg:`<rect x="20" y="10" width="520" height="310" rx="6" fill="#f7efe0"/><rect x="20" y="10" width="520" height="310" rx="6" fill="none" stroke="#c9a14a" stroke-width="3"/>
   <text x="44" y="56" fill="#2a1030" font-size="20" font-weight="700" font-family="Georgia,serif">SCENE 2. The empty stage, late at night.</text>
   <text x="44" y="122" fill="#2a1030" font-size="20" font-weight="800" font-family="Georgia,serif" letter-spacing="1">MAYA:</text>
   <text x="140" y="122" fill="#2a1030" font-size="20" font-family="Georgia,serif">Is anyone still out there?</text>
   <text x="44" y="190" fill="#5a3a1a" font-size="20" font-style="italic" font-family="Georgia,serif">(She steps into the spotlight and listens.)</text>
   <text x="44" y="258" fill="#2a1030" font-size="20" font-weight="800" font-family="Georgia,serif" letter-spacing="1">JONAH:</text>
   <text x="148" y="258" fill="#2a1030" font-size="20" font-family="Georgia,serif">Only the ghost light. And me.</text>`,
  regions:[{id:'scene',name:'The scene heading',rect:[34,28,470,40],at:[500,48]},
    {id:'name',name:'A character name',rect:[34,96,90,40],at:[80,150]},
    {id:'line',name:'Dialogue: the words a character says',rect:[132,96,300,40],at:[460,116]},
    {id:'dir',name:'A stage direction',rect:[34,164,450,40],at:[500,184]}]};
const wave={vb:[600,280],
  bg:`<line x1="20" y1="140" x2="580" y2="140" stroke="#c9b3d6" stroke-width="2" stroke-dasharray="8 8"/><text x="584" y="134" class="qt-lab" font-size="14" text-anchor="end">rest position</text>
   <path d="M20 140 C 70 40, 120 40, 160 140 S 250 240, 300 140 S 390 40, 440 140 S 530 240, 580 140" fill="none" stroke="#35c2b4" stroke-width="6"/>
   <path d="M370 140 V72" stroke="#ffd166" stroke-width="4"/><path d="M370 66 l-8 12 h16z M370 146 l-8 -12 h16z" fill="#ffd166"/>`,
  regions:[{id:'crest',name:'A crest (the highest point)',circle:[90,65,30]},{id:'trough',name:'A trough (the lowest point)',circle:[230,215,30]},
    {id:'rest',name:'A point on the rest position',circle:[300,140,24],at:[300,140]},{id:'amp',name:'The amplitude (height from rest to crest)',rect:[352,86,36,56],at:[420,112]},
    {id:'crest2',name:'A crest (the highest point)',circle:[370,58,26],at:[370,34]}]};
const R=(r,a)=>[+(200+r*Math.cos(a*Math.PI/180)).toFixed(1),+(200+r*Math.sin(a*Math.PI/180)).toFixed(1)];
const layers={vb:[400,400],
  bg:`<circle cx="200" cy="200" r="182" fill="#7a5a3a"/><circle cx="200" cy="200" r="160" fill="#c2522f"/><circle cx="200" cy="200" r="105" fill="#f08a2a"/><circle cx="200" cy="200" r="60" fill="#ffd166"/>`,
  regions:[{id:'crust',name:'The crust',circle:[200,200,182],at:R(171,-125)},{id:'mantle',name:'The mantle',circle:[200,200,160],at:R(133,-30)},
    {id:'outer',name:'The outer core',circle:[200,200,105],at:R(83,62)},{id:'inner',name:'The inner core',circle:[200,200,60],at:[200,200]}]};
const X=lon=>60+(lon+80)*4.4,Y=lat=>170-lat*3.4;
const latlon={vb:[600,340],
  bg:`<rect x="${X(-80)}" y="${Y(40)}" width="${X(40)-X(-80)}" height="${Y(-40)-Y(40)}" fill="#1f3b5a"/>`+
   [-80,-60,-40,-20,0,20,40].map(l=>`<line x1="${X(l)}" y1="${Y(40)}" x2="${X(l)}" y2="${Y(-40)}" stroke="${l===0?'#ffd166':'#7bb4ff'}" stroke-width="${l===0?3:1.5}"/><text x="${X(l)}" y="${Y(-40)+22}" class="qt-lab" font-size="14" text-anchor="middle">${l<0?-l+'°W':l>0?l+'°E':'0°'}</text>`).join('')+
   [-40,-20,0,20,40].map(l=>`<line x1="${X(-80)}" y1="${Y(l)}" x2="${X(40)}" y2="${Y(l)}" stroke="${l===0?'#ffd166':'#7bb4ff'}" stroke-width="${l===0?3:1.5}"/><text x="${X(-80)-8}" y="${Y(l)+5}" class="qt-lab" font-size="14" text-anchor="end">${l>0?l+'°N':l<0?-l+'°S':'0°'}</text>`).join('')+
   `<text x="${X(40)-6}" y="${Y(0)-8}" fill="#ffd166" font-size="13" text-anchor="end">Equator</text><text x="${X(0)+6}" y="${Y(40)+16}" fill="#ffd166" font-size="13">Prime Meridian</text>`,
  regions:[{id:'a',name:'20° N, 40° W',circle:[X(-40),Y(20),18]},{id:'b',name:'40° N, 20° W',circle:[X(-20),Y(40),18]},
    {id:'c',name:'20° S, 40° W',circle:[X(-40),Y(-20),18]},{id:'d',name:'20° N, 40° E',circle:[X(40),Y(20),18]}]};

window.HQ_QITEMS = [
  {id:'pq-m-ineq',t:'multi',sub:'math',teks:'m6.9',pick:'all',q:'Which values of x make x + 7 > 12 true?',c:['3','5','6','8','12'],ok:[2,3,4],
   why:'Subtract 7 from both sides: x > 5. So 6, 8 and 12 work. 5 does not, because 5 + 7 = 12, which is not greater than 12.'},
  {id:'pq-m-n6',t:'multi',sub:'math',teks:'m6.9',pick:2,q:'Which two equations have the solution n = 6?',c:['n + 9 = 15','4n = 20','n ÷ 3 = 2','n − 2 = 8','3n = 24'],ok:[0,2],
   why:'Put 6 in for n: 6 + 9 = 15 ✓ and 6 ÷ 3 = 2 ✓. But 4 × 6 = 24, not 20; 6 − 2 = 4, not 8; and 3 × 6 = 18, not 24.'},
  {id:'pq-m-ops',t:'order',sub:'math',teks:'m6.7',q:'Put the steps for simplifying 3 + 4 × (6 − 2)² in order.',items:['Parentheses: 6 − 2 = 4','Exponent: 4² = 16','Multiply: 4 × 16 = 64','Add: 3 + 64 = 67'],
   why:'Parentheses first, then exponents, then multiplying and dividing, then adding and subtracting. The answer is 67.'},
  {id:'pq-m-rat',t:'order',sub:'math',teks:'m6.3',q:'Put these numbers in order from least to greatest (top = least).',items:['−3.5','−1/2','0.25','1 1/4'],
   why:'Negative numbers are less than zero, and −3.5 is farther left than −0.5. Then 0.25 is a quarter, and 1 1/4 = 1.25 is the greatest.'},
  {id:'pq-m-solve',t:'match',sub:'math',teks:'m6.9',q:'Match each equation to its solution.',pairs:[['x + 8 = 20','x = 12'],['5x = 35','x = 7'],['x − 4 = 9','x = 13'],['x ÷ 2 = 9','x = 18']],
   why:'Undo the operation: 20 − 8 = 12; 35 ÷ 5 = 7; 9 + 4 = 13; 9 × 2 = 18. Check by putting the answer back in.'},
  {id:'pq-m-ratio',t:'match',sub:'math',teks:'m6.4',q:'Match each ratio to an equivalent ratio.',pairs:[['2 : 3','8 : 12'],['3 : 5','9 : 15'],['4 : 1','12 : 3'],['5 : 2','10 : 4']],
   why:'Multiply both parts by the same number: 2 : 3 × 4 = 8 : 12, 3 : 5 × 3 = 9 : 15, 4 : 1 × 3 = 12 : 3, 5 : 2 × 2 = 10 : 4.'},
  {id:'pq-m-dep',t:'sort',sub:'math',teks:'m6.6',q:'In each pair, one quantity depends on the other. Sort them: independent or dependent?',bins:['Independent quantity','Dependent quantity'],
   items:[['Number of tickets bought',0],['Total cost of the tickets',1],['Hours a bus drives',0],['Miles the bus travels',1],['Number of songs downloaded',0],['Money spent on songs',1]],
   why:'The dependent quantity changes because of the independent one: the cost depends on how many tickets, the miles depend on the hours, the money depends on the songs.'},
  {id:'pq-m-sol',t:'sort',sub:'math',teks:'m6.9',q:'Sort the equations by their solution.',bins:['x = 4','x = 9','x = 16'],
   items:[['x + 5 = 9',0],['3x = 27',1],['x ÷ 4 = 4',2],['x − 3 = 6',1],['2x = 8',0],['x − 7 = 9',2]],
   why:'Solve each one: 9 − 5 = 4, 27 ÷ 3 = 9, 4 × 4 = 16, 6 + 3 = 9, 8 ÷ 2 = 4, 9 + 7 = 16.'},
  {id:'pq-m-nl',t:'spot',sub:'math',teks:'m6.9',q:'Solve x + 4 = 1. Tap the solution on the number line.',alt:'A number line from −5 to 5',
   art:{numline:{min:-5,max:5,n:10,labels:{0:'−5',5:'0',10:'5'},names:['−5','−4','−3','−2','−1','0','1','2','3','4','5']}},ok:'n2',
   why:'Subtract 4 from both sides: x = 1 − 4 = −3. Count 3 to the left of 0.'},
  {id:'pq-m-pt',t:'spot',sub:'math',teks:'m6.11',q:'Tap the point (−3, 2).',alt:'A coordinate plane from −5 to 5 with four points',
   art:{grid:{min:-5,max:5,cell:40,every:1},points:[{id:'a',x:-3,y:2},{id:'b',x:2,y:-3},{id:'c',x:3,y:2},{id:'d',x:-2,y:-3}]},ok:'a',
   why:'The first number is x: go 3 left from the origin. The second is y: go 2 up. (−3, 2) is in the top-left part of the plane.'},

  {id:'pq-e-evid',t:'multi',sub:'read',teks:'e6.8e',pick:2,q:'The claim: "Our school should start a drama club." Which two sentences are evidence that supports it?',
   c:['In a class survey, 64 students said they would join a drama club.','Drama clubs give students practice speaking in front of a group.','Some students would rather join the chess club.','The gym is being painted this year.','Drama is a fun word to say.'],ok:[0,1],
   why:'Evidence gives a reason or a fact that backs up the claim. The chess club line argues the other way, and the last two do not connect to the claim at all.'},
  {id:'pq-e-meta',t:'multi',sub:'read',teks:'e6.9',pick:'all',q:'Which sentences use a metaphor?',c:['The stage lights were a sunrise of gold.','Her voice was thunder in the empty hall.','The curtain rose slowly.','The crowd was as quiet as snow.','The actor bowed and smiled.'],ok:[0,1],
   why:'A metaphor says one thing IS another: the lights were a sunrise, her voice was thunder. "As quiet as snow" uses "as", so it is a simile.'},
  {id:'pq-e-ecr',t:'order',sub:'read',teks:'e6.12',q:'Put the parts of a strong ECR paragraph in order.',items:['Answer the question with a clear claim','Give text evidence, like a short quote','Explain how the evidence proves your claim','Close by connecting back to the claim'],
   why:'Claim first, then the evidence, then your explanation of how the evidence proves the claim, then a closing sentence.'},
  {id:'pq-e-plot',t:'order',sub:'read',teks:'e6.7',q:'Put the parts of a plot in the order they happen.',items:['Exposition','Rising action','Climax','Falling action','Resolution'],
   why:'A plot sets up the characters and situation, builds the conflict, reaches a turning point, shows what follows, and settles the conflict.'},
  {id:'pq-e-root',t:'match',sub:'read',teks:'e6.2',q:'Match each Greek or Latin root to its meaning.',pairs:[['bio','life'],['graph','write'],['tele','far'],['port','carry'],['aud','hear']],
   why:'Biology is the study of life, an autograph is self-writing, a telescope sees far, portable means can be carried, and an audience hears.'},
  {id:'pq-e-fig',t:'match',sub:'read',teks:'e6.9',q:'Match each kind of figurative language to an example.',pairs:[['Simile','The spotlight glowed like a full moon.'],['Personification','The old theater groaned and sighed.'],['Hyperbole','I have told you a million times!'],['Alliteration','Seven silver sequins sparkled.']],
   why:'Similes compare with like or as; personification gives human actions to things; hyperbole exaggerates on purpose; alliteration repeats the first sound.'},
  {id:'pq-e-struct',t:'sort',sub:'read',teks:'e6.8d',q:'Sort the sentences by text structure.',bins:['Cause and effect','Compare and contrast','Problem and solution'],
   items:[['Because the storm knocked out the power, the theater went dark.',0],['Heavy rain flooded the parking lot, which made the audience late.',0],['Plays use live actors, but films are recorded ahead of time.',1],['Both musicals and operas tell stories through song.',1],['To fix the dark stage, the crew added two new lights.',2],['Tickets sold out too fast. To fix this, the theater added a second show.',2]],
   why:'Look for signal words: because and which made (cause and effect); but and both (compare and contrast); to fix this (problem and solution).'},
  {id:'pq-e-arg',t:'sort',sub:'read',teks:'e6.8e',q:'Sort the sentences from an argument: claim, evidence or counterargument?',bins:['Claim','Evidence','Counterargument'],
   items:[['Every middle school should have a theater program.',0],['In one school survey, 8 out of 10 drama students said speaking in class got easier.',1],['The school play last spring raised $1,200 for new library books.',1],['Some people say theater programs cost schools too much money.',2],['Others argue that sports teach teamwork better than plays do.',2]],
   why:'The claim is the writer\'s position. Evidence backs it up with facts or examples. A counterargument tells what people on the other side say.'},
  {id:'pq-e-mtn',t:'spot',sub:'read',teks:'e6.7',q:'On the plot diagram, tap the climax: the turning point, where the conflict is most intense.',alt:'A plot diagram: a flat start, a slope up, a peak, a slope down and a flat end',art:mountain,ok:'climax',
   why:'The climax is the peak of the plot diagram. The rising action leads up to it, and the falling action follows it.'},
  {id:'pq-e-dir',t:'spot',sub:'read',teks:'e6.8b',q:'This is a page from a play. Tap the stage direction that tells an actor what to do.',alt:'A page of a play script with a scene heading, character names, lines and a stage direction',art:script,ok:'dir',
   why:'Stage directions tell actors what to do. They are often in parentheses or italics and are not spoken aloud. The scene heading names the setting.'},
  {id:'pq-e-bene',t:'type',sub:'read',teks:'e6.2',q:'The Latin root bene means "good," fact means "do or make," and the suffix -or means "a person who." Type the word for a person who does good, often by giving money to help a theater or a school.',accept:['benefactor','benefactors'],reject:['beneficiary','benefit','benefits','factor'],
   why:'Bene (good) + fact (do) + -or (a person who) = benefactor: a person who does good. The same roots are in benefit and factory.'},
  {id:'pq-e-pers',t:'type',sub:'read',teks:'e6.9',q:'"The wind whispered through the empty seats." The wind is given a human action. What is this kind of figurative language called?',accept:['personification'],reject:['simile','metaphor','hyperbole'],
   why:'Giving a human action, like whispering, to something that is not human is personification.'},

  {id:'pq-s-mech',t:'multi',sub:'sci',teks:'s6.8c',pick:'all',q:'Which are mechanical waves (waves that need a medium to travel through)?',c:['Sound waves','Ocean waves','Seismic (earthquake) waves','Light from the Sun','Radio waves'],ok:[0,1,2],
   why:'Sound, water waves and seismic waves travel through matter: air, water or rock. Light and radio waves are electromagnetic, so they can cross empty space.'},
  {id:'pq-s-coast',t:'multi',sub:'sci',teks:'s6.8',pick:2,q:'A roller coaster car sits still at the very top of the first hill. Which two are true right now?',c:['It has its greatest potential energy','It has no kinetic energy','It has its greatest kinetic energy','Its energy is being destroyed','It has no potential energy'],ok:[0,1],
   why:'High up means the most potential energy; not moving means no kinetic energy. On the way down, potential energy changes into kinetic energy. Energy is never destroyed.'},
  {id:'pq-s-layer',t:'order',sub:'sci',teks:'s6.10',q:'Put Earth\'s layers in order from the surface to the center.',items:['Crust','Mantle','Outer core','Inner core'],
   why:'We live on the thin crust. Under it is the thick mantle, then the liquid outer core and the solid inner core.'},
  {id:'pq-s-flash',t:'order',sub:'sci',teks:'s6.8',q:'Put the energy changes in a flashlight in order.',items:['Chemical energy is stored in the battery','Electrical energy flows through the circuit','The bulb gives off light energy (and some thermal energy)'],
   why:'The battery\'s stored chemical energy becomes electrical energy in the circuit, and the bulb turns it into light and a little heat.'},
  {id:'pq-s-wave',t:'match',sub:'sci',teks:'s6.8c',q:'Match each wave word to its meaning.',pairs:[['Amplitude','Height of a wave from its rest position'],['Wavelength','Distance from one crest to the next'],['Frequency','Number of waves that pass a point each second'],['Crest','The highest point of a transverse wave']],
   why:'Amplitude is about height (and energy), wavelength is a distance, frequency is a count per second, and the crest is the top.'},
  {id:'pq-s-sphere',t:'match',sub:'sci',teks:'s6.10',q:'Match each of Earth\'s spheres to what it includes.',pairs:[['Geosphere','Rocks, soil and Earth\'s interior'],['Hydrosphere','Oceans, rivers, lakes and ice'],['Atmosphere','The layer of gases around Earth'],['Biosphere','All living things']],
   why:'Geo means earth, hydro means water, atmo means vapor or air, and bio means life.'},
  {id:'pq-s-pe',t:'sort',sub:'sci',teks:'s6.8',q:'Sort them: mostly potential energy or mostly kinetic energy?',bins:['Mostly potential energy','Mostly kinetic energy'],
   items:[['A stretched rubber band before it is let go',0],['A skateboarder rolling fast at the bottom of a ramp',1],['A book resting on a high shelf',0],['A spinning fan blade',1],['Water held behind a dam',0],['A soccer ball flying toward the goal',1]],
   why:'Potential energy is stored (by height or stretching). Kinetic energy is energy of motion.'},
  {id:'pq-s-trans',t:'sort',sub:'sci',teks:'s6.8c',q:'Sort the waves: transverse or longitudinal?',bins:['Transverse wave','Longitudinal wave'],
   items:[['Light',0],['A rope shaken up and down',0],['Radio waves',0],['Sound traveling through air',1],['A spring toy pushed and pulled along its length',1]],
   why:'In a transverse wave the matter moves at right angles to the wave (up and down). In a longitudinal wave it moves back and forth along the wave, in compressions.'},
  {id:'pq-s-crest',t:'spot',sub:'sci',teks:'s6.8c',q:'Tap a crest of this transverse wave.',alt:'A wave drawn across a dashed rest line, with an arrow',art:wave,ok:['crest','crest2'],
   why:'A crest is a highest point of a transverse wave. This wave has two crests and two troughs, and the lowest points are troughs. The arrow measures amplitude, from the rest line up to a crest.'},
  {id:'pq-s-mantle',t:'spot',sub:'sci',teks:'s6.10',q:'Earth is cut open in this picture. Tap the mantle.',alt:'Earth cut open, showing four layers',art:layers,ok:'mantle',
   why:'The mantle is the thick layer under the crust, above the outer core. It is the largest layer by volume.'},
  {id:'pq-s-kin',t:'type',sub:'sci',teks:'s6.8',q:'Energy of motion is called ___ energy. Type the missing word.',accept:['kinetic','kinetic energy'],reject:['potential','potential energy'],
   why:'Kinetic energy is the energy of motion. Stored energy is potential energy.'},
  {id:'pq-s-cell',t:'type',sub:'sci',teks:'s6.13',q:'Cell theory says the basic unit of structure and function in all living things is the ___. Type it.',accept:['cell','cells','the cell'],
   why:'All living things are made of one or more cells, and new cells come from cells that already exist.'},

  {id:'pq-ss-ll',t:'spot',sub:'ss',teks:'ss.geo',q:'Tap the point at 20° N, 40° W.',alt:'A grid of latitude and longitude lines with four points',art:latlon,ok:'a',
   why:'Latitude comes first: 20° north of the Equator. Then longitude: 40° west of the Prime Meridian. Mixing them up gives the wrong point.'},
  {id:'pq-ss-lang',t:'multi',sub:'ss',teks:'ss.lat',pick:2,q:'Which two languages do the most people in Latin America speak?',c:['Spanish','Portuguese','Mandarin Chinese','Russian','Japanese'],ok:[0,1],
   why:'Spain colonized most of Latin America, so Spanish is spoken widely. Portugal colonized Brazil, the largest country, so Brazilians speak Portuguese.'},
  {id:'pq-ss-phys',t:'multi',sub:'ss',teks:'ss.lat',pick:'all',q:'Which are physical features of South America?',c:['The Andes Mountains','The Amazon River','The Atacama Desert','The Alps','The Sahara'],ok:[0,1,2],
   why:'The Andes run down the west side, the Amazon flows across the north, and the Atacama in Chile is one of the driest places on Earth. The Alps are in Europe and the Sahara is in Africa.'},
  {id:'pq-ss-latime',t:'order',sub:'ss',teks:'ss.lat',q:'Put these events in Latin American history in order, earliest first.',items:['The Maya build great cities (about 250–900 CE)','The Aztec found Tenochtitlan (1325)','Spanish conquistadors arrive in Mexico (1519)','Mexico wins independence from Spain (1821)','The Panama Canal opens (1914)'],
   why:'The Maya came long before the Aztec. The Spanish conquest began in 1519, independence came three centuries later, and the canal opened in the 1900s.'},
  {id:'pq-ss-eur',t:'order',sub:'ss',teks:'ss.eur',q:'Europe is next in class. Put these in order, earliest first.',items:['Athens tries democracy (about 500 BCE)','The Roman Empire rules much of Europe (about 100 CE)','The Renaissance begins in Italy (1300s)','The Industrial Revolution begins in Britain (1700s)'],
   why:'BCE dates count down toward year 1, so 500 BCE comes before 100 CE. Then the Renaissance, then the Industrial Revolution.'},
  {id:'pq-ss-econ',t:'match',sub:'ss',teks:'ss.econ',q:'Match each economic system to who decides what is made.',pairs:[['Traditional economy','Customs and habits'],['Command economy','The government'],['Market economy','Buyers and sellers'],['Mixed economy','Both the market and the government']],
   why:'Traditional economies follow custom, command economies follow a government plan, market economies follow buyers and sellers, and most real countries are mixed.'},
  {id:'pq-ss-cap',t:'match',sub:'ss',teks:'ss.lat',q:'Match each country to its capital.',pairs:[['Mexico','Mexico City'],['Brazil','Brasília'],['Argentina','Buenos Aires'],['Peru','Lima'],['Cuba','Havana']],
   why:'Brazil\'s capital is Brasília, a planned city, not Rio de Janeiro or São Paulo.'},
  {id:'pq-ss-gov',t:'sort',sub:'ss',teks:'ss.gov',q:'Sort the governments: limited or unlimited?',bins:['Limited government','Unlimited government'],
   items:[['Democracy',0],['Constitutional monarchy',0],['Republic',0],['Absolute monarchy',1],['Dictatorship',1],['Totalitarian state',1]],
   why:'In a limited government, laws such as a constitution limit the rulers. In an unlimited government, one ruler or party holds all the power. Look at whether laws limit the rulers, not at the word in the name.'},
  {id:'pq-ss-push',t:'sort',sub:'ss',teks:'ss.hum',q:'Sort the reasons people migrate: push factor or pull factor?',bins:['Push factor','Pull factor'],
   items:[['War or conflict at home',0],['Jobs that pay more in another country',1],['A drought that ruins the crops',0],['Better schools in a new city',1],['Family members who already moved there',1],['Not enough jobs at home',0]],
   why:'Push factors drive people away from a place; pull factors draw them to a new one.'},
  {id:'pq-ss-canal',t:'type',sub:'ss',teks:'ss.lat',q:'Which canal, opened in 1914, connects the Atlantic and Pacific Oceans across Central America?',accept:['Panama Canal','Panama','the Panama Canal'],reject:['suez','suez canal'],
   why:'The Panama Canal crosses the narrow Isthmus of Panama, so ships no longer have to sail around South America.'},
  {id:'pq-ss-lat',t:'type',sub:'ss',teks:'ss.geo',q:'Lines that run east and west and measure distance north or south of the Equator are lines of ___.',accept:['latitude','parallels','lines of latitude'],reject:['longitude','meridians'],
   why:'Latitude lines (parallels) run east–west and tell how far north or south. Longitude lines (meridians) run north–south.'}
];
})();

(function(){
window.HQ_GUIDES={
'm6.3':{big:'Negative numbers are the other side of zero: the farther left on the number line, the smaller the number, and adding or subtracting is hopping along that line.',
  draw:['Draw a number line from −10 to 10 with 0 in the middle.','Put −8 and −3 on it. Point out that −8 is farther left, so −8 < −3.','Draw a thermometer next to it: −8° is colder than −3°.','Draw arrows from 0 to −5 and from 0 to 5: same length. Write |−5| = |5| = 5.','Order 2, −5, 0, −1 by reading the line left to right.','Adding and subtracting: −4 − 9 means start at −4 and hop 9 to the left, landing on −13. −6 + 12 means start at −6 and hop 12 to the right, landing on 6.'],
  like:'Negatives are like owing money: owing $8 is worse than owing $3, even though 8 is the bigger digit.',
  miss:[['Says −7 is greater than −2 because 7 > 2.','Ask her to put both on the number line and say which is farther right.'],['Writes −4 − 9 = −5 (subtracts the digits and drops the sign).','Ask "which way do you hop?" Subtracting hops left, so the answer must be left of −4: −13.']],
  ask:[['Which is colder, −12° or −4°? How do you know?','−12°, it is farther below zero.'],['What is |−6| and what does it mean?','6, the distance from zero.'],['What is −3 − 5? Show me the hops.','−8: start at −3 and hop 5 to the left.']],
  next:'Equations, inequalities and the coordinate plane all use negative numbers, so this number line keeps coming back.'},
'm6.7':{big:'Math has a reading order so everyone gets the same answer: grouping, exponents, then × and ÷ left to right, then + and − left to right.',
  draw:['Write 3 + 4 × (6 − 2)². Circle the parentheses first: 4.','Rewrite it shorter: 3 + 4 × 4². Circle the exponent: 16.','Rewrite: 3 + 4 × 16. Circle the multiplication: 64.','Rewrite: 3 + 64 = 67. Each line is one step shorter.','Show a tie: 12 ÷ 3 × 2 goes left to right, 4 × 2 = 8.'],
  like:'It is like getting dressed: socks before shoes, or the outfit does not work.',
  miss:[['Works left to right without the order (3 + 4 × 2 = 14).','Have her circle the first step before she computes anything.'],['Does all multiplication before division (12 ÷ 3 × 2 = 2).','× and ÷ tie, so left to right. Ask "which comes first, reading left to right?"']],
  ask:[['What do you do first in 20 − 2 × 5?','2 × 5.'],['Why is 12 ÷ 3 × 2 equal to 8?','Left to right for the tie.'],['Where would you add parentheses to make 2 + 3 × 4 equal 20?','(2 + 3) × 4.']],
  next:'Algebra is built on this order: 2x + 3 means times 2, then add 3.'},
'm6.9':{big:'An equation is a balance: do the same thing to both sides to undo what happened to x.',
  draw:['Draw a balance scale. Put "x + 5" on the left pan and "12" on the right.','Take 5 off both pans. Write x = 7.','Write 4x = 28. Ask "what happened to x?" Times 4. Undo it: divide both sides by 4, x = 7.','Check by putting 7 back in.','For x + 3 > 10, solve the same way (x > 7) and draw an open circle at 7 with an arrow to the right.'],
  like:'An equation is a seesaw that must stay level: whatever you take off one side, take off the other.',
  miss:[['Does the step to one side only.','Ask her to write the step on both sides, every time.'],['Uses the same operation instead of the opposite (x + 5 = 12, so x = 17).','Check: does 17 + 5 make 12? The check catches it.']],
  ask:[['What happened to x in x/3 = 6, and how do you undo it?','Divided by 3; multiply by 3: x = 18.'],['How can you check your answer?','Put it back in the equation.'],['Write an equation for: a number plus 9 is 15.','x + 9 = 15.']],
  next:'Two-step equations in 7th grade are this same move done twice.'},
'm6.4':{big:'A ratio compares two amounts, and it stays fair when you multiply or divide both parts by the same number.',
  draw:['Draw a ratio table with two rows: flour 2, 4, 6 and milk 3, 6, 9.','Show ×2 and ×3 arrows across the top.','Write the rate: 5 songs in 20 minutes, so 1 song is 4 minutes. Then 8 songs = 32 minutes.','Draw a 10 by 10 grid. Shade 45 squares: 45%.','Find 20% of 60: 10% is 6, so 20% is 12.'],
  like:'A ratio is a recipe: double the batch and double every ingredient, or it tastes wrong.',
  miss:[['Adds the same number to both parts (2:3 becomes 4:5).','Ask "is it still the same recipe?" Check with a table.'],['Finds the percent but answers the wrong question (20% off: says $12 instead of $48 left).','Ask her to reread what the question wants before answering.']],
  ask:[['3 notebooks cost $6. How much for 7?','$14, with a unit rate of $2.'],['What is 25% of 80? Show a quick way.','20, a quarter of 80.'],['Is 2:3 the same as 6:9?','Yes, both times 3.']],
  next:'Proportions in 7th grade and slope in 8th grade are ratios in new clothes.'},
'm6.8':{big:'Triangles, parallelograms and trapezoids are rectangles in disguise; cut and slide them and the formulas make sense.',
  draw:['Draw a parallelogram. Cut a triangle off one end (dashed line) and slide it to the other end: a rectangle.','Write A = b × h, and mark the height as a straight-up dashed line.','Draw a triangle inside a parallelogram with the same base and height: it is half. Write A = ½ × b × h.','Draw a trapezoid and write the two bases. Average them, then multiply by the height.','Work one: base 10, height 6 triangle = 30 square units.'],
  like:'It is like a puzzle piece you can slide into place to make a simple rectangle.',
  miss:[['Uses the slanted side as the height.','Ask her to draw the height as a dashed line at a right angle to the base.'],['Forgets the ½ for triangles.','Draw the box around the triangle: the triangle is half of it.']],
  ask:[['Why is a triangle\'s area half of base times height?','Two of them make a parallelogram.'],['Which line is the height here?','The straight-up one, not the slanted side.'],['A parallelogram has base 8 and height 5. Area?','40 square units.']],
  next:'Surface area and volume in 7th grade use these exact formulas.'},
'm6.11':{big:'A point is an address (x, y): go across first, then up or down; and a data set can be described by its center and spread.',
  draw:['Draw x and y axes and number them from −5 to 5.','Plot (3, −2): walk right 3, then climb down 2.','Label the four quadrants with their signs: (+,+), (−,+), (−,−), (+,−).','Write the data 4, 7, 10. Mean: add and share fairly, 21 ÷ 3 = 7.','Order a data set and circle the middle: 9, 3, 7, 5, 6 becomes 3, 5, 6, 7, 9, so the median is 6 and the range is 9 − 3 = 6. For spread around the middle, the IQR is the upper quartile minus the lower quartile.'],
  like:'Plotting is like a building: walk down the hallway (x) before you take the stairs (y).',
  miss:[['Swaps x and y.','Ask "which comes first, the hallway or the stairs?"'],['Finds the median without putting the numbers in order.','Make her rewrite the list in order first.']],
  ask:[['Which quadrant is (−4, 2) in?','Top left (II).'],['What is the median of 3, 9, 4, 8, 6?','6, after ordering 3, 4, 6, 8, 9.'],['What does the mean tell you?','The fair share if everything was evened out.']],
  next:'Graphing lines in 8th grade and algebra lives on this plane.'},
'e6.2':{big:'Most unknown words can be cracked with clues around them and the parts inside them.',
  draw:['Write a sentence with a hard word and box the word.','Underline clue words near it: a definition, an example, a synonym or "unlike/but" for an opposite.','Split the word into parts: un + predict + able.','Write what each part means.','Swap her guess into the sentence and read it again.'],
  like:'A new word is a locked door; context clues and word parts are the keys.',
  miss:[['Guesses from what the word looks like.','Ask "which words in the sentence helped?"'],['Finds a clue but ignores "but" or "unlike".','Point at the signal word and ask if the meaning flips.']],
  ask:[['What clue told you the meaning?','A specific word or phrase in the sentence.'],['What does "geo" mean in geography and geology?','Earth.'],['Does your meaning still make sense when you swap it in?','She rereads with her word.']],
  next:'Greek and Latin roots (photo-, bio-, -ology) unlock most science and history words.'},
'e6.6':{big:'An inference is a smart guess from a text clue plus what you already know, and you must be able to point to the proof.',
  draw:['Make three columns: Text clue, I know, Inference.','Fill in one: "Her hands shook" + "people shake when nervous" = she is nervous.','Write a test question and its four answers.','Cross out answers with no clue in the text, and extreme words like always or never.','Circle the sentence that proves the answer she kept.'],
  like:'An inference is a detective\'s conclusion: no clue, no case.',
  miss:[['Picks an answer that feels right but has no proof.','Ask "show me the sentence." If she cannot, it is a guess.'],['Chooses the answer that is true in real life but not in the text.','Ask "does the text say or show that?"']],
  ask:[['What clue in the text supports that?','A quoted sentence.'],['Why is this wrong answer tempting?','It sounds true but is not in the text, or it is too extreme.'],['What can you infer about how she feels?','A feeling plus a clue.']],
  next:'High school essays and reading tests are inference plus evidence.'},
'e6.7':{big:'Plot is what happens, characters change because of the conflict, and the theme is a full sentence about life.',
  draw:['Draw a story mountain: exposition, rising action, climax, falling action, resolution.','Write one event at each point.','Draw the main character at the start and at the end with one word for each.','Write what she learned.','Turn it into a full-sentence theme with no character names.'],
  like:'Theme is the lesson the story would teach a stranger who never read it.',
  miss:[['Writes a topic word ("friendship") as the theme.','Ask "what about friendship?"'],['Summarizes the plot instead of giving the theme.','If the answer has character names, it is plot.']],
  ask:[['What is the turning point of the story?','The climax, the moment things change.'],['How did the character change, and why?','Before, after and the cause.'],['What is the theme in one sentence?','A life lesson anyone could use.']],
  next:'Every novel and play through high school, and her own stories, use these parts.'},
'e6.8d':{big:'The central idea is what the whole article is mostly about, and the structure is how the writer organized it.',
  draw:['Draw a headline box and write the article\'s point in one sentence.','Draw pillars under it, one per paragraph, each with a detail.','Write the signal words for each structure: first/next (sequence), because/so (cause and effect), however/but (compare), the problem/the solution (problem and solution).','Read the article\'s first and last paragraphs and circle signal words.','Name the structure.'],
  like:'An article is a building: the central idea is the roof, and the details are the pillars holding it up.',
  miss:[['Picks one cool detail as the central idea.','Ask "does every paragraph hold this up?"'],['Names a structure from one signal word in one sentence.','Ask what the whole article does, not one sentence.']],
  ask:[['Write a headline for this article.','One sentence about the whole thing.'],['How is it organized, and which words told you?','A structure plus signal words.'],['Which detail best supports the central idea?','A detail that fits under the roof.']],
  next:'Textbooks, research papers and good notes all use these structures.',
  ws:[['An article uses "first," "next" and "finally." Which structure is it?','Sequence','Compare and contrast','Problem and solution','Description','Time-order words show sequence.'],
    ['An article uses "however," "both" and "unlike." Which structure is it?','Compare and contrast','Sequence','Cause and effect','Problem and solution','Those words show how two things are alike or different.'],
    ['An article explains that a town flooded, so the town built a levee. Which structure fits best?','Problem and solution','Sequence','Description','Compare and contrast','The flood is the problem; the levee is the solution.'],
    ['Which is the best test of a central idea?','Every paragraph supports it','It is the most surprising detail','It is in the first sentence','It is the longest sentence','The central idea covers the whole article.']]},
'e6.8e':{big:'An argument has a claim, reasons with evidence, a counterargument, and a rebuttal.',
  draw:['Draw four boxes in a row: Claim, Evidence, Counterargument, Rebuttal.','Fill them for a short argument (schools should start later).','Highlight facts in one color and opinions in another.','Cross out any "evidence" that is just "everyone knows".','Ask which box is weakest and why.'],
  like:'An argument is a courtroom: the claim is the verdict you want, the evidence is the exhibits, and the rebuttal answers the other lawyer.',
  miss:[['Mixes up the counterargument with the claim.','Ask "whose side is this sentence on?"'],['Accepts an opinion as evidence.','Ask "could you check this?"']],
  ask:[['What is the writer\'s claim?','One sentence the writer wants you to believe.'],['Which evidence is strongest, and why?','Checkable facts, numbers or experts.'],['What would the other side say, and how does the writer answer it?','Counterargument plus rebuttal.']],
  next:'Persuasive essays through high school, and debate, use the same four parts.'},
'e6.12':{big:'An ECR (extended constructed response, the written answer on the STAAR test) is a short paragraph: answer the question, prove it with two pieces of evidence, and explain how they prove it.',
  draw:['Draw a sandwich: top bread, two fillings, bottom bread.','Top bread: turn the question into her answer sentence.','Fillings: two short quotes, each with "In the text..." or "For example...".','Bottom bread: "This shows that..." explaining how the quotes prove the answer.','Check it against the sandwich: is anything missing?'],
  like:'An ECR is a sandwich: the explanation is what holds it together.',
  miss:[['Drops in a quote with no explanation.','Ask "how does this quote prove your answer?" That sentence is where the points are.'],['Answers a different question than the one asked.','Have her use the question\'s own words in her first sentence.']],
  ask:[['What is your answer in one sentence?','A clear claim that uses the question\'s words.'],['Which two quotes prove it best?','Two specific quotes.'],['How does this quote show your answer?','An explanation in her own words.']],
  next:'Every essay through high school grows from this paragraph.'},
'ss.geo':{big:'Latitude lines run east-west and measure north or south; longitude lines run pole to pole and measure east or west; together they give an exact address.',
  draw:['Draw a circle for Earth. Draw the Equator across the middle and label it 0° latitude.','Draw a few more side-to-side lines like ladder rungs: latitude.','Draw lines from pole to pole: longitude. Label the Prime Meridian 0°.','Mark a point about 30°N, 95°W and write "latitude first".','Shade the Northern and Western Hemispheres.'],
  like:'Latitude is a ladder you climb north or south; longitude lines are long, running from pole to pole.',
  miss:[['Writes longitude first.','Remind her: latitude (N/S) always comes first.'],['Mixes up which lines run which way.','Ask "which word sounds like ladder?"']],
  ask:[['Which line is 0° latitude?','The Equator.'],['Houston is about 30°N, 95°W. Which hemispheres is it in?','Northern and Western.'],['Why do we need both latitude and longitude?','One alone gives a whole line, not one point.']],
  next:'World geography and earth science maps use this grid all the time.'},
'ss.econ':{big:'Every society answers what to make, how to make it, and who gets it; who answers decides the economic system.',
  draw:['Write the three questions down the side of the page.','Draw three columns: Tradition decides, Government decides, Buyers and sellers decide.','Label them: traditional, command, market.','Draw a lemonade stand in the market column: she sets the price, customers choose.','Draw an arrow showing most countries are mixed.'],
  like:'It is like deciding dinner: grandma\'s recipe every night (traditional), a cafeteria menu someone else chose (command), or a food court (market).',
  miss:[['Calls the U.S. a pure market economy.','Ask "who builds the roads and runs public schools?" It is mixed.'],['Mixes up command and traditional.','Ask "is it government rules, or how it has always been done?"']],
  ask:[['Who decides what to make in a command economy?','The government.'],['Why do most countries have mixed economies?','Some things work better with rules, others with choice.'],['A village farms the way grandparents did. Which system?','Traditional.']],
  next:'High school economics and U.S. history come back to these three questions.'},
'ss.gov':{big:'Governments differ in who holds power and whether that power is limited by laws.',
  draw:['Draw one stick figure, a few stick figures, and a crowd: autocracy, oligarchy, democracy.','Draw a crown with a rulebook on top of it: limited (constitutional) monarchy.','Draw a ballot box: direct democracy (everyone votes on laws) vs representative (vote for people).','Draw a line between "limited" and "unlimited" and sort a few examples.','Ask where the U.S. goes.'],
  like:'Limited government is a game with a referee; unlimited is a game where the strongest player makes the rules.',
  miss:[['Thinks every monarchy is unlimited.','Ask about a king with a parliament and a constitution.'],['Mixes up direct and representative democracy.','Ask "who votes on the law itself?"']],
  ask:[['What makes a government limited?','A constitution and courts that can say no to leaders.'],['Is the U.S. a direct or representative democracy?','Representative.'],['Who holds power in an oligarchy?','A small group.']],
  next:'U.S. government in high school, and voting at 18.'},
'ss.usc':{big:'The United States and Canada share history, landforms and trade, but differ in government, language and population.',
  draw:['Draw a Venn diagram: U.S. and Canada.','Put shared things in the middle: former British colonies, the Rockies, the Great Plains, the Great Lakes.','Put differences on the sides: president vs prime minister, English and French in Canada.','Draw a line near the border and dots under it: most Canadians live in the south.','Write why: a milder climate and better farmland.'],
  like:'They are like next-door neighbors with the same yard but different house rules.',
  miss:[['Says Canada has a president.','Ask "who leads Canada\'s government?" A prime minister.'],['Thinks Canada has more people because it has more land.','Canada has about one-eighth as many people.']],
  ask:[['Why do most Canadians live near the U.S. border?','Milder climate and more farmland.'],['Name two landforms both countries share.','Rockies, Great Plains, Great Lakes.'],['What language besides English is official in Canada?','French.']],
  next:'U.S. history in 8th grade and world history build on this.'},
'ss.lat':{big:'Latin America was shaped by Indigenous empires, Spanish and Portuguese colonization, and huge landforms.',
  draw:['Draw a rough map: Mexico, Central America, the Caribbean, South America.','Shade Brazil a different color and write "Portuguese".','Draw the Andes down the west side and the Amazon in the middle.','Mark the Maya and Aztec in Mexico and Central America, and the Inca in the Andes.','Write one sentence: the main language tells you who colonized a place, and many people also speak Indigenous languages (Quechua, Nahuatl, Guarani).'],
  like:'The languages are like a family tree: they show who arrived and stayed.',
  miss:[['Thinks everyone speaks Spanish.','Ask "what language is spoken in Brazil?"'],['Mixes up which civilization lived where.','Have her place each one on the map.']],
  ask:[['Why do Brazilians speak Portuguese?','Portugal colonized Brazil.'],['Where did the Inca live?','The Andes.'],['How do the Andes affect where people live?','Mountains, cold, harder farming and travel.']],
  next:'World history, Spanish class and Texas history connect here.'},
's6.6':{big:'Elements are one kind of atom, compounds are elements chemically joined, and mixtures are just mixed and can be separated.',
  draw:['Draw three boxes: all red blocks (element), red and blue blocks snapped together (compound), red and blue blocks loose (mixture).','Write density = mass ÷ volume.','Work one: 30 g ÷ 10 cm³ = 3 g/cm³. Water is 1, so it sinks.','Draw oil floating on water: less dense on top.','List clues of a chemical change: gas, color change, heat or light, a solid forming.'],
  like:'Elements are building blocks of one color; compounds are blocks snapped into a new piece; mixtures are blocks tossed in a bin.',
  miss:[['Calls melting ice a chemical change.','Ask "is it still water?" Same substance means physical.'],['Divides volume by mass for density.','Write the formula first: mass on top.']],
  ask:[['Is salt water a compound or a mixture?','A mixture: you can separate it by evaporating the water.'],['Will a block of 3 g/cm³ float in water?','No, it is denser than water.'],['What are two signs of a chemical change?','Gas, color change, heat or light, a precipitate.']],
  next:'Chemistry in 8th grade and high school starts from atoms, elements and compounds.'},
's6.7':{big:'Forces are pushes or pulls; add them up for the net force: balanced means no change, unbalanced means speeding up, slowing down or turning.',
  draw:['Draw a box with a 20 N arrow right and a 5 N arrow left.','Subtract: net 15 N right. Write "unbalanced: speeds up to the right".','Draw 10 N vs 10 N: balanced, no change.','Draw a hand pushing a wall and the wall pushing back the same amount.','Label it: action and reaction act on different objects.'],
  like:'Net force is a tug of war: the leftover pull decides who moves.',
  miss:[['Adds opposite forces instead of subtracting.','Ask "are these arrows on the same side?"'],['Thinks action-reaction forces cancel.','Ask "which object does each force push on?" Different objects, so they do not cancel.']],
  ask:[['What is the net force if 12 N pushes right and 12 N pushes left?','0, balanced.'],['What happens to motion when forces are unbalanced?','It speeds up, slows down or turns.'],['How does a rocket move up?','It pushes gas down, the gas pushes it up.']],
  next:'Action-reaction pairs are Newton\'s third law, which is in the 6th-grade TEKS (6.7C); 8th grade adds speed, acceleration and all three of Newton\'s laws.'},
's6.8':{big:'Energy is never made or destroyed; it changes form, like stored (potential) energy turning into motion (kinetic).',
  draw:['Draw a roller coaster hill. Label the top "most potential" and the bottom "most kinetic".','Draw arrows showing potential turning into kinetic and back.','Write a flashlight chain: chemical → electrical → light and heat.','Draw a closed circuit and an open one.','Write: "used up" really means changed into heat we cannot use easily.'],
  like:'Energy is like money moving between accounts: it changes place, but the total stays the same.',
  miss:[['Says energy gets used up.','Ask "where did it go?" Usually heat and sound.'],['Mixes up potential and kinetic.','Potential = stored (position), kinetic = moving.']],
  ask:[['Where does a ball have the most potential energy?','At its highest point.'],['What energy changes happen when a ball is dropped?','Potential to kinetic, then sound and heat when it lands.'],['Why does a bulb go out when the switch is open?','The loop is broken.']],
  next:'Energy comes back in 8th grade science, physics and chemistry.'},
's6.8c':{big:'Waves carry energy, not matter; transverse waves wiggle sideways, longitudinal waves squeeze and stretch.',
  draw:['Draw a wavy line. Label a crest, a trough and the amplitude (height from the middle line).','Draw a second wave with crests closer together: higher frequency.','Draw a spring with bunched and spread coils: longitudinal (sound).','Draw a duck bobbing in place as a wave passes: energy moves, the water mostly does not.','Write: sound needs a medium; light does not.'],
  like:'A stadium wave: people stand and sit in place, but the wave travels all the way around.',
  miss:[['Thinks the water travels with the wave.','Ask what the duck does: it bobs in place.'],['Mixes up amplitude and frequency.','Amplitude = how tall (loud), frequency = how many per second (pitch).']],
  ask:[['A singer hits a higher note, just as loud. What changed?','Frequency, not amplitude.'],['Can sound travel in space? Why?','No, there is no matter to carry it.'],['Is sound transverse or longitudinal?','Longitudinal.']],
  next:'Light and sound in 8th grade and physics build on these words.'},
's6.10':{big:'Earth has four spheres that interact, layers inside (crust, mantle, outer core, inner core), and rocks that keep recycling.',
  draw:['Draw a peach cut in half: skin = crust, fruit = mantle, pit = core. Split the pit into outer and inner core.','Draw a scene: a tree in soil, rain, air. Label bio, geo, hydro, atmo.','Draw the rock cycle triangle: igneous, sedimentary, metamorphic, with arrows both ways.','Label the arrows: melt and cool, weather and press, heat and pressure.','Pick an event (a volcano) and list every sphere it touches.'],
  like:'The rock cycle is like recycling paper: old rock gets broken down or melted and made into new rock.',
  miss:[['Thinks the rock cycle goes in one fixed order.','Ask "can an igneous rock become sedimentary?" Yes, many paths.'],['Mixes up the hydrosphere and atmosphere.','Water vs air: ask which one clouds belong to (water in the air touches both).']],
  ask:[['How does a volcano affect the atmosphere?','Ash and gas go into the air.'],['What turns rock into metamorphic rock?','Heat and pressure.'],['Which layer is the thinnest?','The crust.']],
  next:'Earth science in 8th grade and high school uses these spheres and the rock cycle.'},
's6.9':{big:'Seasons come from Earth\'s tilt, not its distance from the Sun; tides come from the Moon\'s and Sun\'s gravity.',
  draw:['Draw a flashlight shining straight down: a small bright spot (summer).','Draw it tilted: a big dim spot (winter).','Draw Earth tilted on its axis at two spots around the Sun. Shade which half leans toward the Sun.','Draw Sun, Earth and Moon in a line: spring tides (biggest).','Draw them at a right angle: neap tides (smallest). Note: "spring" tide has nothing to do with the season; it comes from the water "springing up", and spring tides happen about twice a month all year.'],
  like:'The tilt is like standing near a campfire: lean toward it and you feel warmer, even at the same distance.',
  miss:[['Says summer happens when Earth is closer to the Sun.','Earth is closest in January, during northern winter.'],['Thinks the Moon causes the seasons.','Ask "what does the Moon pull on?" The oceans: tides.']],
  ask:[['Why is it summer in Texas in June?','The Northern Hemisphere tilts toward the Sun.'],['When it is summer in Texas, what season is it in Argentina?','Winter.'],['When are tides the biggest?','When the Sun, Earth and Moon are in a line.']],
  next:'Astronomy and earth science in high school build on tilt and gravity.'},
's6.11':{big:'Some resources renew and some run out, and using them wisely keeps air, water and soil healthy.',
  draw:['Draw two jars: "allowance" (renewable) and "savings" (nonrenewable).','Sort sun, wind, trees, oil, coal and natural gas into them.','Draw three stairs: reduce (top), reuse, recycle.','Draw a scale with costs on one side and benefits on the other for wind power.','Ask her to sort one more resource on her own.'],
  like:'Renewable resources are an allowance that keeps coming; nonrenewable ones are savings that run out.',
  miss:[['Thinks recycling is the most important step.','Point to the stairs: using less comes first.'],['Calls trees nonrenewable.','Trees renew if they are replanted.']],
  ask:[['Is natural gas renewable?','No.'],['Why is "reduce" better than "recycle"?','Less is used in the first place.'],['What is one trade-off of solar power?','Clean, but only when the Sun is out, and it needs space.']],
  next:'Environmental science and engineering in high school use these trade-offs.'},
's6.12':{big:'An ecosystem is living (biotic) and nonliving (abiotic) things working together, and organisms relate in a few main ways.',
  draw:['Draw a pond. Label the cast (fish, frogs, plants: biotic) and the set (water, sunlight, rocks: abiotic).','Draw a scoreboard: +/+ mutualism, +/− parasitism, +/0 commensalism.','Write one example for each: bee and flower, tick and dog, barnacle on a whale.','Draw nested circles: organism, population, community, ecosystem.','Ask where a dead leaf goes (biotic).'],
  like:'An ecosystem is a play: the living things are the cast, the nonliving things are the set.',
  miss:[['Calls dead leaves abiotic.','Ask "did it come from a living thing?"'],['Mixes up parasitism and commensalism.','Ask "is the other one hurt, or not affected?"']],
  ask:[['Clownfish and anemone: which relationship?','Mutualism, both benefit.'],['Is sunlight biotic or abiotic?','Abiotic.'],['What is the difference between a population and a community?','One species vs all species in an area.']],
  next:'Biology in high school studies these relationships in detail.'},
's6.13':{big:'All living things are made of cells, cells are the basic unit of life, and new cells come from existing cells.',
  draw:['Draw two cells: one with a nucleus (eukaryotic), one without (prokaryotic).','Label the membrane, nucleus and cytoplasm.','Write "PRO = NO nucleus" under the bacteria cell.','Draw two columns: autotrophs (make food: plants) and heterotrophs (eat food: animals, fungi).','Put a mushroom in the right column: heterotroph.'],
  like:'A cell is a theater: the nucleus is the director\'s office, and the membrane is the stage door.',
  miss:[['Thinks fungi are plants.','Ask "can a mushroom make its own food?" No.'],['Mixes up prokaryotic and eukaryotic.','"Pro = no nucleus."']],
  ask:[['What are the three parts of cell theory?','Made of cells, the basic unit, cells come from cells.'],['Is a mushroom an autotroph or a heterotroph?','Heterotroph.'],['Which kind of cell are bacteria?','Prokaryotic.']],
  next:'Life science in 7th grade and biology in high school.'},
's6.lab':{big:'A fair test changes one thing, measures one thing, and keeps everything else the same.',
  draw:['Draw two plants side by side. Write "I change: sunlight".','Write "I measure: height".','List what stays the same: water, soil, pot, plant type.','Draw tools: balance (g), graduated cylinder (mL), ruler (cm), thermometer (°C).','Write: hypothesis (testable guess), theory (tested explanation), law (what always happens).'],
  like:'A fair test is a fair race: everyone starts at the same line, and only one thing is different.',
  miss:[['Changes two things at once.','Ask "if both changed, which one made the difference?"'],['Mixes up independent and dependent variables.','"I change it" (independent), "it responds" (dependent).']],
  ask:[['What is the independent variable in this test?','The one thing she changes.'],['Which tool measures volume?','A graduated cylinder.'],['Why keep everything else the same?','So only one thing can explain the result.']],
  next:'Science fairs and every lab class through high school use fair tests.'},
'p5.3':{big:'Decimals compare and add by place value: line up the decimal points.',
  draw:['Write 0.7 and 0.65 in a place value chart: ones, tenths, hundredths.','Add a zero: 0.70 vs 0.65. Now compare: 70 hundredths > 65 hundredths.','Stack 3.45 + 2.8 with the decimal points lined up. Add the zero: 2.80.','Add: 6.25.','Estimate to check: about 3 + 3 = 6.'],
  like:'Decimals are money: $0.70 is more than $0.65, even though 65 looks bigger.',
  miss:[['Says 0.65 > 0.7 because 65 > 7.','Write both as hundredths with a zero.'],['Lines up the right edges instead of the decimal points.','Draw the decimal point column first.']],
  ask:[['Which is greater, 0.4 or 0.38?','0.4 (0.40).'],['What is 1.5 + 0.75?','2.25.'],['Why do we line up the decimal points?','So tenths add to tenths.']],
  next:'Integers and rational numbers in 6th grade put decimals and negatives on one number line.'},
'p5.3f':{big:'Multiplying by a fraction takes part of a number, and dividing by a unit fraction asks how many fit.',
  draw:['Draw a bar for 6 and shade 1/3 of it: 2. Write 1/3 × 6 = 2.','Draw a rectangle split in halves one way and thirds the other: 1/2 × 1/3 = 1/6.','Draw 3 wholes cut into fourths: 3 ÷ 1/4 = 12 pieces.','Draw 1/2 shared by 4: each gets 1/8.','Ask: does multiplying by 1/2 make it bigger or smaller?'],
  like:'Taking 1/3 of 6 cookies is sharing them three ways and keeping one share.',
  miss:[['Thinks multiplying always makes things bigger.','Draw 1/2 × 8: you get 4, smaller.'],['Divides 3 ÷ 1/4 and gets 3/4.','Ask "how many quarters fit in 3 wholes?"']],
  ask:[['What is 1/4 of 20?','5.'],['How many halves are in 3?','6.'],['Is 2/3 × 9 more or less than 9?','Less: 6.']],
  next:'Ratios, rates and percents in 6th grade use fractions of amounts all the time.'},
'p5.4f':{big:'Parentheses come first, then multiply and divide, then add and subtract.',
  draw:['Write 2 × (5 + 3). Circle (5 + 3) = 8. Then 2 × 8 = 16.','Write 2 × 5 + 3 without parentheses: 13.','Put the two side by side: same numbers, different answers.','Write a story: 2 bags of 5 apples plus 3 more.','Ask her to put parentheses in 12 − 4 + 2 to make 6.'],
  like:'Parentheses are a VIP line: whatever is inside goes first.',
  miss:[['Works left to right ignoring parentheses.','Have her circle the parentheses before anything else.'],['Adds before multiplying.','Ask "what comes first, × or +?"']],
  ask:[['What is 3 + 2 × 4?','11.'],['What is (3 + 2) × 4?','20.'],['Where do the parentheses go in 12 − 4 + 2 = 6?','12 − (4 + 2).']],
  next:'6th grade order of operations adds exponents to this same order.'},
'p5.4b':{big:'An equation has an unknown number, and you find it by asking what makes both sides equal.',
  draw:['Write 7 + n = 15. Draw a bar of 15 split into 7 and n.','Find n: 15 − 7 = 8.','Write 4 × n = 36. Draw 4 equal boxes that make 36.','Find n: 36 ÷ 4 = 9.','Check each by putting the number back in.'],
  like:'The unknown is a mystery box: the rest of the equation tells you what is inside.',
  miss:[['Adds instead of using the opposite (n = 22).','Put it back in: 7 + 22 is not 15.'],['Forgets to check.','Make checking the last step, every time.']],
  ask:[['What is n in n − 5 = 12?','17.'],['How did you find it?','The opposite operation.'],['How can you check?','Put the number back in.']],
  next:'One-step equations in 6th grade use a balance to do this with x.'},
'p4.3':{big:'Equivalent fractions name the same amount, and simplest form uses the smallest numbers.',
  draw:['Draw two equal bars. Cut one into 3, shade 2. Cut one into 6, shade 4. Same amount.','Write 2/3 = 4/6 with ×2 on top and bottom.','Simplify 6/8: divide top and bottom by 2 to get 3/4.','Draw the bars for 6/8 and 3/4 to show they match.','Ask her to make one more fraction equal to 3/4.'],
  like:'Equivalent fractions are the same pizza cut into more slices.',
  miss:[['Multiplies only the top or only the bottom.','Ask "did you do the same to both?"'],['Stops simplifying too early (6/12 → 3/6).','Ask "can both still be divided by the same number?"']],
  ask:[['Is 3/9 equal to 1/3?','Yes, divide by 3.'],['Write 4/10 in simplest form.','2/5.'],['Name a fraction equal to 1/2.','2/4, 3/6, 5/10.']],
  next:'Ratios in 6th grade simplify exactly like fractions.'},
'p5.4c':{big:'Number patterns follow a rule like y = 3x (multiply) or y = x + 3 (add), and a table shows the rule.',
  draw:['Draw a table: x = 1, 2, 3, 4 and y = 3, 6, 9, 12.','Ask what happens to x each time: times 3. Write y = 3x.','Draw a second table: y = 4, 5, 6, 7. Write y = x + 3.','Compare: both tables go up by the same amount every row (y = x + 3 goes up 1, y = 3x goes up 3). The difference shows at x = 10: y = x + 3 gives 13, y = 3x gives 30. Multiplying starts at 0 and climbs faster.','Predict y when x = 10 for both rules.'],
  like:'A rule is a machine: put a number in, and the machine always does the same thing to it.',
  miss:[['Looks only down the y column (adds 3 each time) and writes y = x + 3 for y = 3x.','Check the rule on a row: is 3 = 1 + 3? No.'],['Cannot use the rule to predict.','Ask "what is y when x is 10?"']],
  ask:[['What is the rule if x = 2 gives y = 10 and x = 3 gives y = 15?','y = 5x.'],['What is y when x = 7 in y = x + 4?','11.'],['How do you check a rule?','Test it on every row.']],
  next:'Ratios and the coordinate plane in 6th grade use these tables and rules.'},
'p5.4h':{big:'The area of a rectangle is length times width, and perimeter is the distance around.',
  draw:['Draw a 6 by 4 rectangle on grid lines.','Count or multiply: area = 24 square units.','Trace the edge: perimeter = 6 + 4 + 6 + 4 = 20.','Draw a rectangle with area 24 but a different shape (8 by 3) and find its perimeter: 22.','Ask: same area, same perimeter? No.'],
  like:'Area is the carpet; perimeter is the baseboard around the room.',
  miss:[['Mixes up area and perimeter.','Ask "inside or around?"'],['Forgets square units.','Ask her to draw one square unit.']],
  ask:[['Area of a 7 by 5 rectangle?','35 square units.'],['Perimeter of the same rectangle?','24 units.'],['Can two rectangles have the same area but different perimeters?','Yes.']],
  next:'Triangle and trapezoid area in 6th grade start from this rectangle.'},
'p5.8':{big:'A point on a graph is an ordered pair: across first (x), then up (y).',
  draw:['Draw x and y axes in the first quadrant, numbered 0 to 10.','Plot (4, 6): over 4, up 6.','Plot (6, 4) in another color to show the order matters.','Make a table from a pattern (x = 1, 2, 3; y = 2, 4, 6) and plot it.','Ask what the points make: a line.'],
  like:'Ordered pairs are a building: walk down the hall before you take the stairs.',
  miss:[['Swaps x and y.','"Across, then up," every time.'],['Counts the lines from 1 instead of 0.','Start the finger at the origin (0, 0).']],
  ask:[['Where is (0, 5)?','On the y-axis, up 5.'],['Is (3, 7) the same as (7, 3)?','No.'],['What does the origin mean?','(0, 0).']],
  next:'6th grade uses all four quadrants, with negative numbers.'},
'p5.9':{big:'Bar graphs, dot plots and stem-and-leaf plots organize data so you can compare and find patterns.',
  draw:['Make a dot plot of quiz scores: 7, 8, 8, 9, 10, 8.','Circle the tallest stack: the mode.','Make a stem-and-leaf plot for 23, 25, 31, 34, 34.','Draw a bar graph with a scale of 5.','Ask one "how many more" question.'],
  like:'A graph is a snapshot: it shows the whole crowd at once.',
  miss:[['Reads a stem-and-leaf plot as single digits.','Ask her to say the full number: stem 3, leaf 4 is 34.'],['Ignores the scale on a bar graph.','Ask "what is each line worth?"']],
  ask:[['Quiz scores: 7, 8, 8, 9, 10, 8. Which score is the most common?','8 (it shows up three times).'],['What number is stem 2, leaf 5?','25.'],['A bar graph has a scale of 5. A bar stops halfway between the 20 line and the 25 line. About what number does it show?','About 22 or 23 (halfway between 20 and 25).']],
  next:'6th grade adds mean, median, range and the shape of data.',
  ws:[['Dot plot of pets per family: 0 has 2 dots, 1 has 5 dots, 2 has 3 dots. How many families were asked?','10','3','5','8','Count every dot: 2 + 5 + 3 = 10.'],
    ['A stem-and-leaf plot has stem 4 with leaves 1, 3, 3, 8. Which numbers does that row show?','41, 43, 43, 48','4, 1, 3, 3, 8','41, 43, 48','14, 34, 34, 84','Each leaf joins the stem: stem 4, leaf 1 is 41. A repeated leaf is a repeated number.'],
    ['Scores: 12, 15, 15, 18, 20. What is the range?','8','5','15','20','Range = biggest − smallest = 20 − 12 = 8.'],
    ['On a bar graph with a scale of 10, the soccer bar reaches 40 and the swim bar reaches 25. How many more chose soccer?','15','25','65','10','40 − 25 = 15.'],
    ['Which graph is best for showing how many times each score happened on a quiz?','A dot plot','A map','A circle with no labels','A word list','A dot plot puts one dot over each score, so the tallest stack is easy to see.'],
    ['A frequency table says: red 6, blue 9, green 4. Which color was chosen the least?','Green','Red','Blue','They tie','4 is the smallest count.'],
    ['Stem-and-leaf rows: stem 2 has leaves 0, 5 and stem 3 has leaves 1, 1, 6. How many data values are there?','5','2','3','6','Count the leaves: 2 + 3 = 5.']]},
'p5.10':{big:'Income is money earned; taxes, saving and ways to pay all change how much you can spend.',
  draw:['Draw an income bar. Cut off a slice for taxes.','Split the rest into save and spend.','Draw a debit card ("money you have") and a credit card ("money you borrow and pay back").','Write a small budget: $100 earned, $10 tax, $20 save, $70 spend.','Ask what happens if a credit card is not paid back on time (interest).'],
  like:'A paycheck is a pie: taxes take a slice first, and you decide how to cut the rest.',
  miss:[['Thinks a credit card is free money.','Ask "who pays it back?" She does, sometimes with interest.'],['Forgets taxes in a budget.','Ask "is all of the income yours to spend?"']],
  ask:[['What is the difference between gross and net income?','Before and after taxes.'],['Why save part of your income?','For goals and emergencies.'],['Debit or credit: which uses money you already have?','Debit.']],
  next:'6th grade personal finance covers checking accounts, credit history and paying for college.',
  ws:[['Gross income is $200 and $30 goes to taxes. What is the net income?','$170','$230','$200','$30','Net income is what is left after taxes: 200 − 30 = 170.'],
    ['Which is income?','Money earned babysitting','Money spent on a movie','Money paid for taxes','Money borrowed on a credit card','Income is money that comes in, usually from work.'],
    ['A credit card bill is not paid on time. What usually happens?','Interest is added, so you owe more','The bill goes away','The bank pays it for you','You get a refund','Borrowed money not paid back on time grows with interest.'],
    ['Which helps pay for roads, schools and parks?','Taxes','A savings account','A debit card','A coupon','Governments use tax money for public services.'],
    ['Maya earns $50 and saves 20% of it. How much does she save?','$10','$20','$5','$40','20% of 50 = 0.2 × 50 = 10.'],
    ['Which is the best reason to keep a budget?','To plan spending so you do not spend more than you earn','To make taxes go away','To get a bigger paycheck','To use a credit card more','A budget is a plan for income, saving and spending.'],
    ['A debit card takes money...','Straight from your own bank account','From money the bank lends you','From the government','From a gift card only','Debit uses money you already have; credit is borrowed.'],
    ['A job pays $12 an hour. How much is earned in 5 hours, before taxes?','$60','$17','$50','$72','12 × 5 = 60.'],
    ['Which is a fixed expense in a monthly budget?','Rent that stays the same each month','Snacks','Movie tickets','Gifts','A fixed expense does not change from month to month.']]},
'm6.6':{big:'In a relationship, one quantity causes the change (independent, x) and the other responds (dependent, y); a table, a graph and an equation can all show it.',
  draw:['Write the sentence "The cost depends on the number of tickets." Circle the part after "depends on": independent.','Make a table: tickets 1, 2, 3, 4 and cost 8, 16, 24, 32.','Test every row: cost = 8 × tickets. Write c = 8t.','Draw a graph: tickets across (x), cost up (y). The points make a straight line through (0, 0).','Use the rule: 5 tickets cost 8 × 5 = $40.'],
  like:'The independent variable is the light switch; the dependent variable is the light that responds.',
  miss:[['Checks only the first row (1 → 4 could be ×4 or +3).','Ask her to test the rule on every row.'],['Puts the dependent variable on the x-axis.','Ask "which one causes the change?" That one goes across.']],
  ask:[['In "plant height depends on days of sunlight," which is independent?','Days of sunlight.'],['A table goes 2 → 10, 3 → 15, 4 → 20. What is the rule?','y = 5x.'],['How would the graph of y = 5x look?','A straight line through (0, 0).']],
  next:'Slope and y = mx + b in 7th and 8th grade start right here.'},
'm6.14':{big:'Debit spends money you already have; credit borrows money you must pay back, and paying on time builds a good credit history.',
  draw:['Draw two cards: debit ("my money, gone now") and credit ("the bank\'s money, paid back later").','Write an account: $80. Subtract a $25 debit purchase, add a $40 deposit: $95.','Draw a report card labeled "credit history" with "paid on time ✓".','List ways to pay for college: savings, scholarships, grants (not paid back), loans (paid back), work-study.','Ask which ones are paid back.'],
  like:'Credit is like borrowing a friend\'s bike: return it on time and they lend it again; return it late and it costs you.',
  miss:[['Thinks a credit card is free money.','Ask "who pays the bill, and what if it is late?" Interest makes it cost more.'],['Adds a purchase to the balance instead of subtracting it.','Have her say "money out" or "money in" for each line first.']],
  ask:[['You have $50, spend $12 with debit, then deposit $20. What is your balance?','$58.'],['Why does paying on time matter?','It builds a good credit history, so borrowing later costs less.'],['Which college money does not get paid back?','Savings, scholarships and grants.']],
  next:'Her first job, first bank account and first car will use all of this.'},
'e6.8b':{big:'Poets use line breaks, stanzas and rhythm to point at words, and playwrights show characters through dialogue and stage directions.',
  draw:['Copy a short poem with its line breaks. Circle the last word of each line.','Mark each break with a slash and read it with a pause.','Write a line of a play: a name, a stage direction in parentheses, and what the character says.','Draw two columns: "says" and "does". Fill them for the character.','Circle where the two do not match: that shows how the character really feels.'],
  like:'A line break is a pause button the poet presses for you.',
  miss:[['Skips the stage directions or reads them as dialogue.','Ask "what is the character doing while they talk?"'],['Reads a poem straight through without the pauses.','Have her read it out loud: pause a little at each line break, and stop fully only at periods and commas.']],
  ask:[['Why did the poet end the line on that word?','To make you pause on it and notice it.'],['What does this stage direction tell you about the character?','A feeling the words do not say.'],['How is a stanza like a paragraph?','It groups lines around one idea.']],
  next:'High school English studies poems and plays, including Shakespeare, with the same tools.'},
'e6.9':{big:'Every choice a writer makes, from point of view to figurative language to tone, serves the writer\'s purpose.',
  draw:['Write three purposes: inform, persuade, entertain. Draw one clue for each (facts, reasons, a plot).','Draw a speech bubble with "I" (first person) and one with "he / she" (third person).','Make a chart of four figures: simile (like/as), metaphor (is), personification (human actions), hyperbole (huge exaggeration).','Find one sentence with a figure and name it.','Write "tone = the author\'s attitude, mood = how I feel."'],
  like:'An author is a movie director: every camera angle and song is picked on purpose.',
  miss:[['Mixes up tone and mood.','Ask "is that how the writer feels, or how you feel reading it?"'],['Names a figure but not why the author used it.','Ask "what does it make you see or feel?"']],
  ask:[['Who is telling this story, and how do you know?','First or third person, from the pronouns.'],['What figure of speech is "the wind howled"?','Personification.'],['Why did the author choose those words?','The effect: a mood or an idea.']],
  next:'Every essay about literature in high school analyzes author\'s craft.'},
'ss.cult':{big:'Culture is a group\'s whole way of life, and it spreads from place to place (cultural diffusion).',
  draw:['Draw an iceberg. Above the water: food, clothes, language. Below: beliefs, values, family roles.','Draw arrows from a few places to home: pizza from Italy, tacos from Mexico.','Write the three ways culture spreads: migration, trade, technology.','Make two columns of world religions: one God, began in Southwest Asia (Judaism, Christianity, Islam); began in South Asia (Hinduism, Buddhism).','Ask her for one example of diffusion from her own day.'],
  like:'Culture is like a recipe passed around: each place adds its own flavor.',
  miss:[['Thinks culture means only food and clothing.','Point to the bottom of the iceberg: beliefs and values are bigger.'],['Calls another culture "weird".','Ask "how would someone from there see our customs?"']],
  ask:[['What is cultural diffusion?','A custom or idea spreading from one place to another.'],['Name one part of culture you cannot see.','Beliefs, values, family roles.'],['Where did Judaism, Christianity and Islam begin?','Southwest Asia.']],
  next:'Every region unit this spring starts with its culture and religions.'},
'ss.hum':{big:'People cluster where life is easier: near water, on flat land, in a good climate, near jobs; push factors drive them away and pull factors draw them in.',
  draw:['Draw a river and put a crowd of dots along it.','Draw a push arrow (war, drought, no jobs) and a pull arrow (jobs, safety, family).','Write density = people ÷ land area.','Work it: Town A 5,000 ÷ 50 = 100; Town B 3,000 ÷ 10 = 300. Town B is denser.','Ask why Canada has a low density.'],
  like:'Density is how crowded the elevator is, not how many people are in the whole building.',
  miss:[['Mixes up total population and density.','Ask "how many people per square mile?" and make her divide.'],['Mixes up push and pull.','Ask "does it make people leave, or come?"']],
  ask:[['Which is denser: 4,000 people on 20 square miles, or 6,000 on 60?','The first: 200 vs 100 per square mile.'],['Name one push factor and one pull factor.','War or drought; jobs or safety.'],['Why do so many cities sit on rivers or coasts?','Water to drink, farm and trade.']],
  next:'Every region this spring asks where people live and why.'},
'ss.eur':{big:'Europe is a small continent of peninsulas and seas that gave the world democracy, Roman law and the Industrial Revolution; today 27 countries work together in the European Union.',
  draw:['Sketch Europe and shade its peninsulas: Italy, Spain, Greece, Scandinavia.','Draw ships on the seas: ports made Europeans traders.','Make a timeline of ideas: Greece (democracy), Rome (laws and roads), Britain (factories).','Draw a circle of stars and write "EU: 27 countries; the UK left in 2020".','Draw a warm ocean current arrow toward western Europe.'],
  like:'Europe\'s coastline is like a hand with many fingers reaching into the sea.',
  miss:[['Thinks Europe is cold because it is far north.','Ask what the warm ocean current does: it keeps western Europe milder.'],['Thinks the EU is one country.','Ask "do they still have their own governments?" Yes.']],
  ask:[['Why did so many Europeans become traders and explorers?','Long coastlines and many ports.'],['Why did the Industrial Revolution start in Britain?','Resources, transport and money came together there first.'],['What is the European Union for?','Free trade and keeping peace.']],
  next:'World history and 8th grade U.S. history keep coming back to Europe.'},
'ss.rus':{big:'Russia is the largest country on Earth, crossing Europe and Asia; until 1991 it led the Soviet Union, which split into 15 republics.',
  draw:['Draw a long Russia across a map and mark the Ural Mountains.','Shade west of the Urals: where most people live.','Write "11 time zones" with a sun on one end and a moon on the other.','Draw a big circle "Soviet Union" breaking into 15 pieces in 1991.','Label permafrost in Siberia.'],
  like:'Russia is so wide that one end is going to bed while the other is waking up.',
  miss:[['Thinks Russia and the Soviet Union are the same.','Ask "how many republics were in the Soviet Union?" 15; Russia was the biggest.'],['Thinks most Russians live in Siberia.','Ask what permafrost does to farming and building.']],
  ask:[['Why do so few people live in Siberia?','Harsh cold and frozen ground.'],['What happened in 1991?','The Soviet Union split into 15 countries.'],['What kind of economy did the Soviet Union have?','A command economy.']],
  next:'World history covers the Cold War between the U.S. and the Soviet Union.'},
'ss.eas':{big:'East Asia holds about one in five people on Earth; rivers fed its first civilizations, and the Ring of Fire shakes Japan.',
  draw:['Sketch China, Korea and Japan.','Draw the Huang He and the Chang Jiang through China and write "first cities grew here".','Draw a red line along Japan: the Ring of Fire (earthquakes, volcanoes).','Split Korea with a line: North (dictatorship, command) and South (democracy, market).','Shade Japan\'s coasts where most people live.'],
  like:'Japan\'s cities are like people crowded on the edge of a pool because the middle is too deep: mountains leave only the coasts.',
  miss:[['Thinks China, Japan and Korea share one language.','Ask her to name one difference: language, history or government.'],['Mixes up North and South Korea.','Ask which one votes for its leaders.']],
  ask:[['Why are Japan\'s people packed along the coasts?','Mountains cover most of the land.'],['Why does Japan have so many earthquakes?','It sits where plates meet, on the Ring of Fire.'],['How are North and South Korea different?','Government and economy.']],
  next:'East Asia\'s trade and technology shape the world economy, a big topic in high school.'},
'ss.sea':{big:'Southeast Asia has a mainland and many islands, and the monsoon rains grow the rice that feeds the region.',
  draw:['Sketch the mainland (Vietnam, Thailand, Cambodia, Laos, Myanmar) and the islands (Indonesia, the Philippines).','Draw the Mekong River on the mainland.','Draw rain clouds and flooded rice paddies: the summer monsoon.','Write which countries were colonies, and "Thailand: never a colony".','Write the main religions: Thailand mostly Buddhist, Indonesia mostly Muslim, the Philippines mostly Christian.'],
  like:'The monsoon is like a giant watering can that comes back every summer.',
  miss:[['Thinks the whole region has one religion.','Ask her to name the main religion in Thailand, Indonesia and the Philippines.'],['Mixes up the mainland and island countries.','Have her sort five countries into two columns.']],
  ask:[['Why do farmers depend on the monsoon?','The rain waters the rice.'],['Which country was never a colony?','Thailand.'],['Why do island countries here have volcanoes?','They sit on the Ring of Fire.']],
  next:'The review of the units from the U.S. and Canada through Southeast Asia ties these regions together.'},
'ss.sas':{big:'South Asia sits below the Himalayas; it is home to Hinduism and Buddhism, and India became the world\'s largest democracy after independence in 1947.',
  draw:['Draw the Himalayas across the top and write "highest mountains".','Draw the Ganges and Indus flowing down from them, with dots for crowded cities.','Draw monsoon clouds: too little rain = drought, too much = floods in low Bangladesh.','Write "1947: Britain leaves; India and Pakistan".','List the countries: India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, the Maldives.'],
  like:'The Himalayas are a water tower: their snow feeds the rivers that millions of people live along.',
  miss:[['Thinks India is the whole region.','Ask her to name two other South Asian countries.'],['Forgets how India won independence.','Ask "war or protest?" Gandhi led marches and boycotts.']],
  ask:[['Why do so many people live along the Ganges?','Water for farming and drinking.'],['What happened in 1947?','India and Pakistan became independent from Britain.'],['Why does Bangladesh flood?','It is low land, and the monsoon brings heavy rain.']],
  next:'World history covers empires, independence movements and world religions.'},
'ss.swa':{big:'Southwest Asia and North Africa are mostly dry: early civilizations grew along rivers, three world religions began here, and oil drives the economy while fresh water is precious.',
  draw:['Sketch the region and shade the deserts tan.','Draw the Nile, Tigris and Euphrates in blue and write "farming where it hardly rains".','Mark Jerusalem and write "holy to Judaism, Christianity and Islam".','Draw oil barrels and a water drop: plenty of oil, scarce water.','Draw a plant turning sea water into fresh water (desalination).'],
  like:'A river in the desert is like a long garden hose: life grows only where it runs.',
  miss:[['Thinks everyone in the region is Arab.','Ask about Iran (mostly Persian), Turkey (mostly Turkish) and Israel (mostly Jewish).'],['Forgets why cities grew by rivers.','Ask "where could you farm in a desert?"']],
  ask:[['Why do almost all Egyptians live near the Nile?','It is the only big water source.'],['Which three religions began here?','Judaism, Christianity and Islam.'],['Why do some countries turn sea water into fresh water?','Fresh water is scarce.']],
  next:'World history starts in Mesopotamia and Egypt.'},
'ss.ssa':{big:'Africa south of the Sahara runs from the dry Sahel through savannas to rainforest; its great empires traded gold, and most countries won independence in the 1950s and 1960s.',
  draw:['Draw Africa and bands from north to the Equator: desert, Sahel, savanna, rainforest.','Draw gold and salt trading across the Sahara and write Ghana, Mali, Songhai.','Write "Mansa Musa of Mali: one of history\'s richest people".','Make a timeline: Ghana independent 1957; Mandela president of South Africa 1994.','Write "Africa has 54 countries; about 48 of them are south of the Sahara" (the count depends on which northern countries are included).'],
  like:'The climate bands are like stripes on a flag, running from dry to wet as you go toward the Equator.',
  miss:[['Thinks Africa is one country or all jungle.','Ask "how many countries?" Africa has 54 (about 48 south of the Sahara), and most of the land is savanna and desert.'],['Mixes up the Sahara and the Sahel.','The Sahel is the dry edge just south of the Sahara.']],
  ask:[['What did the empires of Ghana and Mali trade?','Gold and salt.'],['Why is the Sahel getting drier?','Drought plus overuse turns land into desert.'],['What happened in South Africa in 1994?','Nelson Mandela became its first Black president.']],
  next:'World history and biology (human origins in East Africa) come back to this region.'},
'ss.aus':{big:'Australia is a country and a continent; the Pacific islands around it are tall volcanic islands or low coral atolls, and Antarctica is kept for science.',
  draw:['Draw Australia and shade the dry Outback in the middle.','Put dots on the southeast coast: where most people live.','Draw a tall volcanic island and a flat ring-shaped atoll side by side.','Write "Capital: Canberra (not Sydney)".','Draw the Equator above Australia and write "seasons are opposite to Texas".'],
  like:'Australia\'s people live like guests around a big table: on the edges, because the middle is empty and dry.',
  miss:[['Thinks Sydney is the capital.','Ask her to check: it is Canberra.'],['Mixes up high and low islands.','Ask "volcano or coral?"']],
  ask:[['Why do most Australians live on the coast?','The Outback is very dry.'],['Why are Australia\'s seasons opposite to ours?','It is south of the Equator.'],['How is a coral atoll different from a volcanic island?','Low and flat with little fresh water, versus tall with good soil.']],
  next:'Science connects here too: reefs, marsupials and climate.'}
};
})();

(function(){
const t=(id,x,y,s,z,f,o)=>Object.assign({k:'t',id,x,y,t:s,z:z||34,f:f||'ink'},o||{});
const r=(id,x,y,w,h,f,o)=>Object.assign({k:'r',id,x,y,w,h,f},o||{});
const c=(id,x,y,rr,f,o)=>Object.assign({k:'c',id,x,y,r:rr,f},o||{});
const u=(id,use,x,y,sc,f,o)=>Object.assign({k:'u',id,use,x,y,sc:sc||1,f},o||{});
const l=(id,x1,y1,x2,y2,s,o)=>Object.assign({k:'l',id,x1,y1,x2,y2,s:s||'ink'},o||{});
const p=(id,d,s,o)=>Object.assign({k:'p',id,d,s},o||{});
const g=(id,x,y,kids,o)=>Object.assign({k:'g',id,x,y,kids},o||{});
const seq=(verb,ids,step,start,arg)=>ids.map((id,i)=>`${verb} ${id}${arg?' '+arg(i):''} @${((start||0)+i*step).toFixed(2)}`).join('; ');
const ids=(pre,n,from)=>Array.from({length:n},(_,i)=>pre+((from||0)+i));
const sine=(x0,x1,y,A,L)=>{let d=`M${x0} ${y}`;for(let x=x0,k=0;x<x1;x+=L/2,k++)d+=` Q${x+L/4} ${k%2?y+2*A:y-2*A} ${x+L/2} ${y}`;return d};
const TAG=()=>t('tag',930,526,'Practice argument (made-up facts)',23,'dim',{a:'e'});
const SCALE=kids=>g('bm',480,290,[l('beam',-300,0,300,0,'dim',{sw:8}),l('s1',-250,0,-250,40,'dim',{sw:3}),l('s2',250,0,250,40,'dim',{sw:3}),u('pl','pan',-250,40,1.8,'dim'),u('pr','pan',250,40,1.8,'dim'),
  t('fo',-250,112,'FOR the claim',26,'good'),t('ag',250,112,'AGAINST',26,'a3'),...kids]);
const wts=(pre,n,x0,cols)=>Array.from({length:n},(_,i)=>r(pre+i,x0+(i%cols)*24,-8-Math.floor(i/cols)*24,22,22,'acc',{rx:4}));

window.HQ_VIDEO_THEME={name:'stage',bg:'stage',kicker:'Spotlight video',
  col:{bg:'#170b1c',bg2:'#2a1430',panel:'#1d0f22',panel2:'#2c1834',ink:'#f7eefa',dim:'#cbb3d3',acc:'#ffd166',a2:'#7fd3e6',a3:'#ff7aa2',good:'#6fdc8c',bad:'#ff6b6b',line:'#4a2a55',curtain:'#7a1f3a',glow:'#6a3f80',skin:'#c99a7a'}};

const EU={main:'M330 250 L420 200 L520 195 L640 170 L770 160 L820 260 L770 330 L650 330 L605 300 L520 320 L470 300 L420 320 L380 300 Z',
  ib:'M262 282 L352 268 L392 306 L366 376 L286 398 L246 360 Z',it:'M500 316 L522 320 L560 378 L596 418 L580 432 L542 398 L506 352 Z',gr:'M603 304 L652 330 L662 380 L632 412 L612 382 L596 340 Z',
  sc:'M470 182 L500 92 L560 60 L604 80 L582 150 L542 186 L520 160 L500 192 Z',br:'M330 150 L372 138 L384 200 L352 232 L324 210 Z'};
const LA={mx:'M120 70 L330 62 L362 118 L322 150 L334 190 L382 210 L404 240 L362 252 L300 222 L250 172 L196 118 Z',ca:'M382 236 L420 262 L452 286 L470 300 L458 308 L420 290 L392 262 Z',
  sa:'M470 300 Q500 284 540 282 L578 286 Q612 290 640 312 Q662 328 690 344 L706 372 Q700 394 680 406 Q668 430 650 444 Q628 458 610 470 L592 482 Q576 500 562 516 L548 536 L536 532 Q528 500 526 470 Q520 440 508 412 Q488 386 474 360 Q462 340 466 320 Z'};
const RU='M110 220 L250 170 L420 146 L600 112 L760 100 L880 140 L862 222 L800 252 L700 242 L620 282 L520 292 L400 302 L300 322 L200 302 L126 272 Z';

window.HQ_VIDEOS=[
{id:'pv-balance',teks:'m6.9',sub:'math',title:'The balance scale',
 sum:'An equation is a balance: undo what happened to x, and do the same to both sides.',
 next:'Next: inequalities, solved the same way, with a whole range of answers.',
 scenes:[
  {title:'A balance',els:[p('ful','M480 236 L440 330 H520 Z',null,{f:'line'}),t('eq',480,110,'x + 5 = 12',60,'acc'),
    g('bm',480,230,[l('beam',-300,0,300,0,'dim',{sw:8}),l('s1',-250,0,-250,40,'dim',{sw:3}),l('s2',250,0,250,40,'dim',{sw:3}),u('pl','pan',-250,40,1.8,'dim'),u('pr','pan',250,40,1.8,'dim'),
      r('x',-338,-6,44,44,'a3',{rx:6}),t('xl',-316,26,'x',32,'bg',{halo:'a3'}),...wts('a',5,-286,5),...wts('b',12,168,6)])],
   beats:[{say:'An equation is a balance. Both sides weigh exactly the same. Your job is to find the mystery number that keeps it level.' ,do:'float bm 4 2.6 @0.5 ~*; '+'pop bm'},
          {say:'Here a mystery box, x, plus 5 weights balances 12 weights. That is x plus 5 equals 12.',do:'float bm 4 2.6 @0.7 ~*; '+'in eq; hl x @1; hl xl @1'+'; pulse x .03 2.6 @1.8 ~*'}]},
  {title:'Undo it, on both sides',els:[p('ful','M480 236 L440 330 H520 Z',null,{f:'line'}),t('eq',480,110,'x + 5 = 12',60,'acc',{ts:['x + 5 = 12','x + 5 − 5 = 12 − 5','x = 7']}),
    g('bm',480,230,[l('beam',-300,0,300,0,'dim',{sw:8}),l('s1',-250,0,-250,40,'dim',{sw:3}),l('s2',250,0,250,40,'dim',{sw:3}),u('pl','pan',-250,40,1.8,'dim'),u('pr','pan',250,40,1.8,'dim'),
      r('x',-338,-6,44,44,'a3',{rx:6}),t('xl',-316,26,'x',32,'bg',{halo:'a3'}),...wts('a',5,-286,5),...wts('b',12,168,6)]),t('tip',480,450,'Tipped! Do the same to the other side.',32,'a3')],
   beats:[{say:'To get x alone, ask what happened to it. 5 was added, so undo it: take 5 away.',do:seq('out',ids('a',5),.25,1)+'; spin bm 8 @2.4 ~.8',min:4},
          {say:'But taking from one side tips the scale. Fair is fair: take 5 from the other side too.',do:'in tip; swap eq 1 @1; '+seq('out',['b7','b8','b9','b10','b11'],.25,1.4)+'; spin bm 0 @2.8 ~.8; out tip @3.2'},
          {say:'Now x balances 7 weights. So x equals 7.',do:'swap eq 2; hl x @.8'+'; pulse x .03 2.6 @1.6 ~*'}]},
  {title:'Times works too',els:[p('ful','M480 236 L440 330 H520 Z',null,{f:'line'}),t('eq',480,110,'4x = 28',60,'acc',{ts:['4x = 28','4x ÷ 4 = 28 ÷ 4','x = 7']}),
    g('bm',480,230,[l('beam',-300,0,300,0,'dim',{sw:8}),l('s1',-250,0,-250,40,'dim',{sw:3}),l('s2',250,0,250,40,'dim',{sw:3}),u('pl','pan',-250,40,1.8,'dim'),u('pr','pan',250,40,1.8,'dim'),
      ...[0,1,2,3].map(i=>r('x'+i,-338+i*46,-6,42,42,'a3',{rx:6})),...[0,1,2,3].map(i=>t('xl'+i,-317+i*46,24,'x',26,'bg')),r('blk',190,-52,120,88,'acc',{rx:8}),t('bn',250,8,'28',40,'bg',{halo:'acc',ts:['28','7']})])],
   beats:[{say:'Try 4x equals 28. Four mystery boxes balance 28.',do:seq('hl',['x0','x1','x2','x3'],.3,0)},
          {say:'x was multiplied by 4, so undo it: divide both sides by 4. One box balances 28 divided by 4, which is 7.',do:'float bm 4 2.6 @4.0 ~*; pulse eq .05 2.2 @4.0 ~*; '+'swap eq 1; '+seq('out',['x1','x2','x3','xl1','xl2','xl3'],.1,1.2)+'; swap bn 1 @2.4 ~.6; grow blk .6 @2.2; swap eq 2 @3.6'+'; pulse eq .03 2.6 @4.0 ~*',min:5}]},
  {title:'Check it',els:[p('fa','M250 300 L222 360 H278 Z',null,{f:'line'}),t('a',250,150,'4 × 7 = 28',44,'acc'),
    g('ka',250,300,[l('kbm',-170,0,170,0,'dim',{sw:7}),l('ks1',-120,0,-120,40,'dim',{sw:3}),l('ks2',120,0,120,40,'dim',{sw:3}),u('kpl','pan',-120,40,1.3,'dim',{idle:0}),u('kpr','pan',120,40,1.3,'dim',{idle:0}),
      ...[0,1,2,3].map(i=>r('k7'+i,-170+i*25,8,22,30,'a3',{rx:4})),...[0,1,2,3].map(i=>t('k7l'+i,-159+i*25,30,'7',20,'bg',{halo:'a3'})),
      r('kb',82,-14,76,52,'acc',{rx:8}),t('kbl',120,22,'28',30,'bg',{halo:'acc'})]),t('b',250,398,'Balanced ✓',30,'good'),
    p('fb','M710 300 L682 360 H738 Z',null,{f:'line'}),t('sb',710,150,'x − 3 = 10',34,'a2',{ts:['x − 3 = 10','x − 3 + 3 = 10 + 3','x = 13']}),
    g('kc',710,300,[l('mbm',-170,0,170,0,'dim',{sw:7}),l('ms1',-120,0,-120,40,'dim',{sw:3}),l('ms2',120,0,120,40,'dim',{sw:3}),u('mpl','pan',-120,40,1.3,'dim',{idle:0}),u('mpr','pan',120,40,1.3,'dim',{idle:0}),
      r('mx',-180,-4,64,42,'a3',{rx:6}),t('mxl',-148,24,'x − 3',22,'bg',{halo:'a3',ts:['x − 3','x']}),r('mt',62,-4,60,42,'a2',{rx:6}),t('mn',92,26,'10',28,'bg',{halo:'a2',ts:['10','13']}),
      ...[0,1,2].map(i=>r('pa'+i,-110+i*18,22,16,16,'acc',{rx:3})),...[0,1,2].map(i=>r('pb'+i,128+i*18,22,16,16,'acc',{rx:3}))]),
    t('nx',480,500,'Next: inequalities',32,'dim')],
   beats:[{say:'Always check by putting your answer back in. 4 times 7 is 28. Balanced!',do:'spin ka 9 ~.3; in a @.2; '+seq('pop',ids('k7',4),.35,.6)+'; '+seq('pop',ids('k7l',4),.35,.7)+'; spin ka -3 @2.3 ~.5; spin ka 0 @2.8 ~.5; pop b @3.3; float ka 3 2.6 @3.6 ~*'},
          {say:'If an equation subtracts, like x minus 3 equals 10, add 3 to both sides instead, so x is 13. A balance cannot show taking away, but the rule is the same: always do the opposite.',do:'in fb; in kc; in sb @.3; '+seq('pop',ids('pa',3),.3,1.6)+'; spin kc -8 @2.4 ~.6; '+seq('pop',ids('pb',3),.3,3.6)+'; spin kc 2 @4.5 ~.5; spin kc 0 @5 ~.5; swap sb 1 @5.6; swap mxl 1 @7.2; '+seq('out',ids('pa',3),.15,7.2)+'; swap mn 1 @7.4 ~.5; '+seq('out',ids('pb',3),.15,7.4)+'; swap sb 2 @9; float kc 3 2.8 @9.6 ~*; pulse b .05 3 @2 ~*'},
          {say:'Next come inequalities. You solve them the same way, but the answer is a whole range of numbers.',do:'in nx; float ka 3 2.6 ~*; float kc 3 2.8 @.4 ~*; pulse b .05 2.4 @.6 ~*'}]}],
 check:[{q:'Solve x + 9 = 15. What do you do to both sides?',c:['Subtract 9','Add 9','Divide by 9','Multiply by 15'],why:'9 was added to x, so undo it by subtracting 9 from both sides: x = 6.'},
        {q:'What is x if 5x = 35?',c:['7','30','40','175'],why:'Undo times 5 by dividing both sides by 5: 35 ÷ 5 = 7.'}]},

{id:'pv-ineq',teks:'m6.9',sub:'math',title:'Inequalities: a range on stage',st:'Inequalities',
 sum:'Solve an inequality like an equation, then show every answer on a number line with an open or closed circle.',
 next:'Next: how one quantity depends on another, in tables and graphs.',
 scenes:[
  {title:'Solve it like an equation',els:[l('b10',600,250,600,90,'a2',{sw:56,cap:'butt'}),l('b7',780,250,780,138,'a3',{sw:56,cap:'butt'}),t('l10',600,284,'10',30,'a2'),t('l7',780,284,'7',30,'a3'),t('gt',690,190,'>',72,'acc'),t('gw',690,80,'greater than',28,'acc'),
    t('s1',250,120,'x + 3 > 10',54,'acc'),t('s2',250,190,'−3     −3',42,'a3'),t('s3',250,265,'x > 7',58,'good'),l('nll',80,400,880,400,'ink',{sw:5}),p('nlk','M120 386 V414 M210 386 V414 M300 386 V414 M390 386 V414 M480 386 V414 M570 386 V414 M660 386 V414 M750 386 V414 M840 386 V414','ink',{sw:4}),t('nln0',120,444,'4',28,'dim'),t('nln1',210,444,'5',28,'dim'),t('nln2',300,444,'6',28,'dim'),t('nln3',390,444,'7',28,'dim'),t('nln4',480,444,'8',28,'dim'),t('nln5',570,444,'9',28,'dim'),t('nln6',660,444,'10',28,'dim'),t('nln7',750,444,'11',28,'dim'),t('nln8',840,444,'12',28,'dim'),c('oc',390,400,15,'bg',{s:'acc',sw:5}),l('ar',390,400,880,400,'acc',{sw:12,ar:1}),
    ...[0,1,2].map(i=>c('dt'+i,480+i*90,400,9,'good'))],
   ph:[[60,-10,'s1 s2 s3'],[-100,0,'b10 b7 l10 l7 gt gw'],[0,80,'nll nlk nln0 nln1 nln2 nln3 nln4 nln5 nln6 nln7 nln8 oc ar dt0 dt1 dt2',.72,480,400]],
   beats:[{say:'An inequality compares two sides that are not equal, using greater than or less than.',do:'draw b10 ~.8; draw b7 @.3 ~.8; in l10 @.6; in l7 @.8; pop gt @1.4; in gw @1.8; hl gt @2.6; pulse gt .05 1.6 @3.4 ~*'},
          {say:'Solve x plus 3 is greater than 10 just like an equation. Undo the plus 3 by subtracting 3 from both sides.',do:'float b10 8 2.4 @0.7 ~*; float b7 -8 2.4 @0.7 ~*; pulse gt .08 1.2 @0.7 ~*; '+'in s1; in s2 @2; hl s2 @3; by s2 0 6 @3.6 ~.3; by s2 0 -6 @3.9 ~.3'},
          {say:'So x is greater than 7.',do:'float b10 8 2.4 @0.0 ~*; float b7 -8 2.4 @0.0 ~*; pulse gt .08 1.2 @0.0 ~*; '+'pop s3; in nll @.3; in nlk @.3; '+seq('in',ids('nln',9),.05,.4)+'; pop oc @1; draw ar @1.3 ~1; '+seq('pop',ids('dt',3),.25,1.6)+'; '+ids('dt',3).map((x,i)=>`float ${x} 6 1.2 @${(2.4+i*.2).toFixed(1)} ~*`).join('; '),min:3.6}]},
  {title:'Every answer on a line',els:[l('nl',120,300,840,300,'ink',{sw:5}),...Array.from({length:9},(_,i)=>l('k'+i,120+i*90,284,120+i*90,316,'ink',{sw:4})),...Array.from({length:9},(_,i)=>t('n'+i,120+i*90,360,String(4+i),30,'dim')),
    l('ar',390,300,880,300,'acc',{sw:14,ar:1}),c('oc',390,300,16,'bg',{s:'acc',sw:5}),u('st1','star',480,230,.8,'good'),u('st2','star',615,230,.8,'good'),t('big',800,230,'100 →',30,'good'),
    t('t7',390,440,'Test 7:  7 + 3 = 10.  Is 10 > 10?  No.',32,'a3',{pt:'Test 7:  7 + 3 = 10.\nIs 10 > 10?  No.'}),t('h',480,100,'x > 7',56,'acc'),c('hop',480,300,18,'good',{o:0})],
   ph:[[90,-10,'t7'],[0,0,'nl k0 k1 k2 k3 k4 k5 k6 k7 k8 n0 n1 n2 n3 n4 n5 n6 n7 n8 ar oc st1 st2 big hop',.75,480,300]],
   beats:[{say:'But x is not one number. It is every number bigger than 7: 8, 9 and a half, 100. All of them work.',do:'in h; draw nl ~1; '+seq('in',ids('k',9),.08,.6)+'; '+seq('in',ids('n',9),.08,.6)+'; pop st1 @1.8; pop st2 @2.4; in big @3; in hop @3; pulse st1 .14 1.4 @3 ~*; pulse st2 .14 1.4 @3.5 ~*; move hop 615 300 @4.1 ~.5; by hop 0 -26 @4.1 ~.25; by hop 0 26 @4.35 ~.25; move hop 750 300 @4.8 ~.5; by hop 0 -26 @4.8 ~.25; by hop 0 26 @5.05 ~.25; move hop 840 300 @5.5 ~.5; by hop 0 -26 @5.5 ~.25; by hop 0 26 @5.75 ~.25; move hop 480 300 @6.4 ~.5; by hop 0 -26 @6.4 ~.25; by hop 0 26 @6.65 ~.25; move hop 615 300 @7.1 ~.5; by hop 0 -26 @7.1 ~.25; by hop 0 26 @7.35 ~.25'},
          {say:'On a number line, draw an open circle at 7, then an arrow to the right.',do:'float st1 5 1.8 @1.7 ~*; float st2 5 2.2 @1.7 ~*; pulse h .04 2.6 @1.7 ~*; '+'pop oc; draw ar @.6 ~1.2; move hop 480 300 ~.4'},
          {say:'Why open? Test 7. 7 plus 3 is 10, and 10 is not greater than 10. So 7 itself does not count.',do:'float st1 5 1.8 @0.0 ~*; float st2 5 2.2 @0.0 ~*; pulse h .04 2.6 @0.0 ~*; '+'in t7; move hop 390 300 @.4 ~.6; col hop a3 @1.2; hl oc @1.6; move hop 480 300 @2.6 ~.6; col hop good @3.2; pulse oc .08 1.6 @2.4 ~*; float hop 12 1 @3.4 ~*'}]},
  {title:'At least means it counts',els:[l('nl',120,300,840,300,'ink',{sw:5}),...Array.from({length:5},(_,i)=>l('k'+i,120+i*180,284,120+i*180,316,'ink',{sw:4})),...[45,60,75,90,105].map((v,i)=>t('n'+i,120+i*180,360,'$'+v,30,'dim')),
    l('ar',480,300,880,300,'acc',{sw:14,ar:1}),c('cc',480,300,16,'acc',{s:'acc',sw:5}),t('h',480,90,'45 + x ≥ 120',52,'acc',{ts:['45 + x ≥ 120','x ≥ 75']}),t('st',480,160,'Costumes cost at least $120. You have $45.',30,'ink',{pt:'Costumes cost at least $120.\nYou have $45.'}),t('cl',480,450,'≥ or ≤ : fill in the circle',32,'a2'),t('axl',480,400,'extra dollars x',28,'dim')],
   ph:[[0,20,'nl k0 k1 k2 k3 k4 n0 n1 n2 n3 n4 ar cc axl',.75,480,300]],
   beats:[{say:'If a story says at least, use greater than or equal to, and fill in the circle, because that number counts.',do:'pulse cl .05 2.4 @1.4 ~*; pulse axl .05 2.8 @1.4 ~*; '+'in cl; draw nl @.4; in axl @.8; in k0; in k1; in k2; in k3; in k4; in n0; in n1; in n2; in n3; in n4'},
          {say:'Costumes cost at least 120 dollars and you have 45. So 45 plus x is at least 120, and x is at least 75 more dollars.',do:'pulse cl .05 2.4 @6.4 ~*; pulse axl .05 2.8 @6.4 ~*; '+'in st; in h @1.4; swap h 1 @4; pop cc @4.4; draw ar @4.8 ~1'+'; pulse ar .03 2.6 @5.8 ~*',min:6}]},
  {title:'Up next',els:[t('ha',110,200,'x > 3',40,'acc',{a:'s'}),t('hb',110,380,'x ≥ 3',40,'good',{a:'s'}),l('nal',260,200,820,200,'ink',{sw:5}),p('nak','M300 186 V214 M380 186 V214 M460 186 V214 M540 186 V214 M620 186 V214 M700 186 V214 M780 186 V214','ink',{sw:4}),t('nan0',300,244,'0',28,'dim'),t('nan1',380,244,'1',28,'dim'),t('nan2',460,244,'2',28,'dim'),t('nan3',540,244,'3',28,'dim'),t('nan4',620,244,'4',28,'dim'),t('nan5',700,244,'5',28,'dim'),t('nan6',780,244,'6',28,'dim'),l('nbl',260,380,820,380,'ink',{sw:5}),p('nbk','M300 366 V394 M380 366 V394 M460 366 V394 M540 366 V394 M620 366 V394 M700 366 V394 M780 366 V394','ink',{sw:4}),t('nbn0',300,424,'0',28,'dim'),t('nbn1',380,424,'1',28,'dim'),t('nbn2',460,424,'2',28,'dim'),t('nbn3',540,424,'3',28,'dim'),t('nbn4',620,424,'4',28,'dim'),t('nbn5',700,424,'5',28,'dim'),t('nbn6',780,424,'6',28,'dim'),
    c('oa',540,200,15,'bg',{s:'acc',sw:5}),l('aa',540,200,880,200,'acc',{sw:12,ar:1}),c('ob',540,380,15,'bg',{s:'good',sw:5}),c('fb',540,380,15,'good',{sc0:.2}),l('ab',540,380,880,380,'good',{sw:12,ar:1}),
    t('ta',690,150,'open circle: 3 does not count',28,'acc'),t('tb',690,330,'filled circle: 3 counts',28,'good'),t('nx',480,510,'Next: what changes what',30,'dim')],
   ph:[[0,-10,'nal nak nan0 nan1 nan2 nan3 nan4 nan5 nan6 oa aa',.8,560,200],[0,40,'nbl nbk nbn0 nbn1 nbn2 nbn3 nbn4 nbn5 nbn6 ob fb ab',.8,560,380],[70,0,'ha'],[70,30,'hb'],[-130,-10,'ta'],[-130,40,'tb']],
   beats:[{say:'Open circle for greater than or less than. Filled circle for or equal to. Next, you will see how one quantity depends on another, in tables, graphs and equations.',do:'in ha; in nal; in nak; '+seq('in',ids('nan',7),.05,.2)+'; pop oa @.8; draw aa @1.1 ~.9; in ta @1.6; in hb @3.2; in nbl @3.2; in nbk @3.2; '+seq('in',ids('nbn',7),.05,3.4)+'; pop ob @4; in fb @4.6 ~.2; grow fb 1 @4.6 ~.8; draw ab @5.2 ~.9; in tb @5.6; hl fb @6.6; in nx @8.6; pulse oa .08 1.4 @7.4 ~*; pulse fb .08 1.4 @7.6 ~*',min:9}]}],
 check:[{q:'Solve x + 4 > 9.',c:['x > 5','x > 13','x = 5','x < 5'],why:'Subtract 4 from both sides: x > 5.'},
        {q:'On a number line for x ≥ 3, what goes at 3?',c:['A filled-in circle','An open circle','A star','Nothing'],why:'"Or equal to" means 3 counts, so the circle is filled in.'}]},

{id:'pv-depend',teks:'m6.6',sub:'math',title:'What changes what',
 sum:'Tickets and cost: the independent quantity drives the dependent one, in a table, a graph and an equation.',
 next:'Next: ratios and rates. $8 per ticket is a unit rate.',
 scenes:[
  {title:'Cause and response',els:[u('tk','ticket',270,262,1.3,'acc',{idle:0}),...[0,1,2,3].map(k=>u('tf'+k,'ticket',270,262,.8,'acc')),l('ar',360,262,540,262,'acc',{sw:8,ar:1}),
    t('tn',270,336,'0 tickets',28,'a2',{ts:['0 tickets','1 ticket','2 tickets','3 tickets','4 tickets']}),
    r('mt',560,196,260,132,'bg2',{s:'good',sw:4,rx:14}),t('cost',690,286,'$0',64,'good',{ts:['$0','$8','$16','$24','$32']}),
    t('i',270,420,'tickets: INDEPENDENT',30,'a2'),t('d',690,420,'cost: DEPENDENT',30,'a3'),t('s',480,110,'The cost DEPENDS ON the number of tickets.',32,'acc')],
   beats:[{say:'In many situations, one amount causes another to change.',do:'pop tk; in tn @.4; in mt @.6; pop cost @.9; float tk 4 2.2 @1.6 ~*'},
          {say:'The more tickets you buy, the more you pay. The cost depends on the number of tickets.',do:'draw ar; in s @.4; '+[0,1,2].map(k=>{const a=.6+k*1.7;return`pop tf${k} @${a.toFixed(1)} ~.3; swap tn ${k+1} @${a.toFixed(1)}; move tf${k} 500 262 @${(a+.3).toFixed(1)} ~.7; out tf${k} @${(a+.9).toFixed(1)} ~.3; swap cost ${k+1} @${(a+1).toFixed(1)}`}).join('; ')+'; pulse mt .04 2.2 @6 ~*'},
          {say:'The one that causes the change is independent. The one that responds is dependent.',do:'in i; pop tf3 @.4 ~.3; swap tn 4 @.4; move tf3 500 262 @.7 ~.7; out tf3 @1.3 ~.3; swap cost 4 @1.4; in d @1.6; pulse d .05 2.6 @2.1 ~*; pulse cost .05 2.2 @2.1 ~*'}]},
  {title:'Build a table',ph:[[-40,0,'x8']],els:[r('hd',300,90,360,56,'bg2',{s:'line',sw:3}),t('h1',390,130,'tickets t',30,'a2'),t('h2',570,130,'cost c',30,'a3'),
    ...[1,2,3,4,5].flatMap(n=>[t('r'+n,390,130+n*56,String(n),34),t('v'+n,570,130+n*56,'$'+8*n,34,'acc')]),t('rule',480,480,'c = 8t',56,'good'),t('x8',780,300,'× 8 every row',30,'acc')],
   beats:[{say:'Tickets cost 8 dollars each. Build a table: 1 ticket, 8 dollars. 2 tickets, 16. 3 tickets, 24.',do:'in hd; in h1; in h2; '+seq('in',['r1','v1','r2','v2','r3','v3'],.4,.6)+'; in r4 @3.2; in v4 @3.2; in r5 @3.4; in v5 @3.4'},
          {say:'Check every row. Each cost is 8 times the tickets, so the rule is c equals 8 t.',do:'in x8; '+seq('hl',['v1','v2','v3','v4','v5'],.3,.4)+'; pop rule @2'+'; pulse rule .03 2.6 @2.5 ~*'}]},
  {title:'Graph it',els:[l('ax',180,460,820,460,'ink',{sw:4,ar:1}),l('ay',180,460,180,80,'ink',{sw:4,ar:1}),t('xl',820,524,'tickets (independent) →',24,'a2',{a:'e'}),t('yl',200,70,'cost (dependent)',26,'a3',{a:'s'}),
    ...[1,2,3,4,5].map(n=>c('pt'+n,180+n*110,460-n*68,10,'acc')),...[1,2,3,4,5].map(n=>t('tx'+n,180+n*110,494,String(n),27,'dim')),...[1,2,3,4,5].map(n=>t('ty'+n,166,467-n*68,'$'+8*n,27,'dim',{a:'e'})),l('ln',180,460,800,77,'good',{sw:4}),t('z',180,500,'0',26,'dim')],
   beats:[{say:'On a graph, the independent quantity goes across the bottom, and the dependent quantity goes up the side.',do:'pulse xl .06 2.2 @3.2 ~*; pulse ax .04 2.6 @3.2 ~*; '+'draw ax; draw ay @.4; in xl @1; in yl @1.6; '+seq('in',ids('tx',5,1),.1,1.2)+'; '+seq('in',ids('ty',5,1),.1,1.8)},
          {say:'Plot the table. The points make a straight line that starts at zero. That is the pattern of c equals 8 t.',do:'pulse xl .06 2.2 @0.0 ~*; pulse ax .04 2.6 @0.0 ~*; '+seq('pop',ids('pt',5,1),.3,0)+'; draw ln @1.8 ~1.2; in z @1.8'+'; pulse ln .03 2.6 @3.0 ~*'}]},
  {title:'Test every row',els:[t('q',480,100,'1 → 4   2 → 8   3 → 12',44,'acc'),r('m1',170,180,220,120,'bg2',{s:'line',sw:4,rx:14}),p('ch1','M144 254 L162 268 L144 282','line',{sw:4}),l('o1',280,304,280,326,'line',{sw:4,ar:1}),r('m2',570,180,220,120,'bg2',{s:'line',sw:4,rx:14}),p('ch2','M544 254 L562 268 L544 282','line',{sw:4}),l('o2',680,304,680,326,'line',{sw:4,ar:1}),
    t('a1',280,226,'+ 3?',36,'a3'),t('a2',680,226,'× 4?',36,'a2'),t('c1',125,274,'1',36,'ink',{ts:['1','2']}),t('c2',480,274,'1',36,'ink',{ts:['1','2','3']}),
    t('n1',280,356,'1 + 3 = 4 ✓',32,'ink',{ts:['1 + 3 = 4 ✓','2 + 3 = 5 ✗']}),t('n2',680,356,'1 × 4 = 4 ✓',32,'ink',{ts:['1 × 4 = 4 ✓','2 × 4 = 8 ✓','3 × 4 = 12 ✓']}),t('nx',480,470,'Next: ratios and unit rates',34,'dim')],
   beats:[{say:'Careful: if the first row shows 1 and 4, the rule could be plus 3 or times 4. Test every row before you decide.',min:9.5,
     do:'in q; in m1 @.5; in ch1 @.5; in o1 @.5; in a1 @.5; in m2 @.8; in ch2 @.8; in o2 @.8; in a2 @.8; in c1 @1.2; in c2 @1.2; move c1 280 274 @1.5 ~.6; move c2 680 274 @1.5 ~.6; out c1 @2.1 ~.3; out c2 @2.1 ~.3; in n1 @2.2; in n2 @2.2; '+
       'move c1 125 274 @2.6 ~.1; move c2 480 274 @2.6 ~.1; swap c1 1 @2.7 ~.1; swap c2 1 @2.7 ~.1; in c1 @2.9; in c2 @2.9; move c1 280 274 @3.4 ~.6; move c2 680 274 @3.4 ~.6; out c1 @4 ~.3; out c2 @4 ~.3; swap n1 1 @4.1; swap n2 1 @4.1; col n1 bad @4.4; col a1 bad @4.4; hl n1 @4.5; '+
       'move c2 480 274 @5 ~.1; swap c2 2 @5.1 ~.1; in c2 @5.2; move c2 680 274 @5.6 ~.6; out c2 @6.2 ~.3; swap n2 2 @6.3; col n2 good @6.6; col a2 good @6.6; hl n2 @6.7; pulse m2 .04 2.2 @7.4 ~*'},
          {say:'Next come ratios and rates. 8 dollars per ticket is a unit rate, and that is where class goes next.',do:'in nx; pulse m2 .04 2.2 ~*; pulse n1 .05 2.6 @.5 ~*; pulse nx .03 2.6 @1 ~*'}]}],
 check:[{q:'"The time you practice affects your score." Which is the independent quantity?',c:['Time practicing','Your score','Both','Neither'],why:'Practice time causes the change; the score depends on it.'},
        {q:'Museum tickets cost $9 each. What is the rule for the cost c of t tickets?',c:['c = 9t','c = t + 9','t = 9c','c = 9 + 9'],why:'Each ticket adds 9 dollars, so the cost is 9 times the tickets.'}]},

{id:'pv-ratio',teks:'m6.4',sub:'math',title:'Ratio tables are lighting cues',st:'Ratio tables',
 sum:'Rose and blue stage lights keep the same mood when both parts are multiplied, never added.',
 next:'Next: percents, which are ratios out of 100.',
 scenes:[
  {title:'The lighting cue',els:[...[0,1].map(i=>u('ra'+i,'lamp',220+i*110,90,1,'a3')),...[0,1,2].map(i=>u('bl'+i,'lamp',540+i*110,90,1,'a2')),
    ...[0,1].map(i=>p('rc'+i,`M${200+i*110} 112 L${150+i*110} 420 L${290+i*110} 420 L${240+i*110} 112Z`,null,{f:'rgba(255,122,162,.3)',o:0})),...[0,1,2].map(i=>p('bc'+i,`M${520+i*110} 112 L${470+i*110} 420 L${610+i*110} 420 L${560+i*110} 112Z`,null,{f:'rgba(127,211,230,.3)',o:0})),
    t('rt',480,470,'2 rose : 3 blue',48,'acc')],
   beats:[{say:'A ratio compares two amounts. For this scene the lighting cue says: 2 rose lights for every 3 blue lights.',do:'float rc0 4 2.2 @2.9 ~*; float bc1 4 2.6 @2.9 ~*; '+seq('pop',['ra0','ra1','bl0','bl1','bl2'],.2,0)+'; '+['rc0','rc1','bc0','bc1','bc2'].map((x,i)=>`in ${x} @${(1.2+i*.2).toFixed(1)}`).join('; ')+'; in rt @2.4'},
          {say:'That is the ratio 2 to 3, and it sets the mood of the scene.',do:'hl rt; '+['rc0','rc1','bc0','bc1','bc2'].map(x=>`out ${x} @1 ~.6; in ${x} @1.6 ~.6`).join('; ')+'; pulse rc0 .03 2.6 @2.2 ~*'}]},
  {title:'A bigger stage',els:[r('tb',140,150,680,200,'bg2',{s:'line',sw:3}),t('h1',200,225,'rose',30,'a3'),t('h2',200,310,'blue',30,'a2'),
    ...[1,2,3,4].flatMap(k=>[t('ro'+k,250+k*120,225,String(2*k),40,'a3'),t('bo'+k,250+k*120,310,String(3*k),40,'a2'),t('mx'+k,250+k*120,440,'× '+k,28,'acc')]),t('h',480,100,'Multiply both parts by the same number',34,'acc'),...[2,3,4].map(k=>p('cv'+k,`M370 350 Q${(370+250+k*120)/2} ${380+k*12} ${250+k*120} 350`,'acc',{sw:3}))],
   beats:[{say:'For a bigger stage, keep the same mood. Multiply both parts by the same number.',do:'pulse cv4 .06 2.2 @1.1 ~*; pulse h .04 2.8 @1.1 ~*; '+'in tb; in h; in h1; in h2; in ro1 @.6; in bo1 @.6; in mx1 @.6'},
          {say:'Times 2 is 4 rose and 6 blue. Times 3 is 6 and 9. Times 4 is 8 and 12. That is a ratio table.',do:'pulse cv4 .06 2.2 @0.0 ~*; pulse h .04 2.8 @0.0 ~*; '+'in ro2; in bo2; in mx2; draw cv2 ~.6; in ro3 @1.8; in bo3 @1.8; in mx3 @1.8; draw cv3 @1.8 ~.6; in ro4 @3.2; in bo4 @3.2; in mx4 @3.2; draw cv4 @3.2 ~.6; '+seq('hl',['ro2','ro3','ro4'],.3,4)+'; '+seq('hl',['bo2','bo3','bo4'],.3,5)+'; pulse ro4 .03 2.6 @6 ~*'}]},
  {title:'The trap: adding',els:[t('a',300,120,'4 : 6',56,'good'),t('b',660,120,'4 : 5',56,'bad'),...[0,1,2,3].map(i=>r('ga'+i,160+i*70,200,60,60,'a3')),...[0,1,2,3,4,5].map(i=>r('ha'+i,160+(i%3)*95,280+Math.floor(i/3)*70,60,60,'a2')),
    ...[0,1,2,3].map(i=>r('gb'+i,520+i*70,200,60,60,'a3')),...[0,1,2,3,4].map(i=>r('hb'+i,520+(i%3)*95,280+Math.floor(i/3)*70,60,60,'a2')),t('w1',300,470,'2:3 × 2 ✓ same mood',28,'good'),t('w2',660,470,'2:3 + 2 ✗ new mood',28,'bad')],
   beats:[{say:'Here is the trap. Adding 2 to each part gives 4 to 5. That is a different ratio, and the color of the scene changes.',do:'pulse w2 .06 2.2 @2.7 ~*; pulse b .06 2.6 @2.7 ~*; '+'in b; '+seq('in',['gb0','gb1','gb2','gb3','hb0','hb1','hb2','hb3','hb4'],.12,.4)+'; in w2 @2.2'},
          {say:'4 to 6 has more blue than 4 to 5. Multiply, never add, to keep a ratio the same.',do:'pulse w2 .06 2.2 @2.1 ~*; pulse b .06 2.6 @2.1 ~*; '+'in a; '+seq('in',['ga0','ga1','ga2','ga3','ha0','ha1','ha2','ha3','ha4','ha5'],.1,.3)+'; in w1 @1.6'+'; pulse w1 .03 2.6 @2.1 ~*'}]},
  {title:'Ratios become rates',els:[t('a',480,110,'5 songs → 20 minutes',40,'ink'),...[0,1,2,3,4].map(k=>r('q'+k,282+k*80,150,76,52,'a2',{rx:6})),t('u1',320,184,'4 min',22,'bg',{halo:'acc'}),
    t('b',480,252,'20 ÷ 5 = 4 minutes per song',32,'acc'),...[0,1,2,3,4,5,6,7].map(k=>r('w'+k,162+k*80,284,76,52,'good',{rx:6})),
    t('cc',480,392,'4 minutes',40,'good',{ts:[4,8,12,16,20,24,28,32].map(m=>m+' minutes').concat(['8 songs × 4 = 32 minutes'])}),t('ur',480,446,'unit rate = amount for ONE',28,'a2'),t('nx',480,500,'Next: percents, ratios out of 100',28,'dim')],
   beats:[{say:'Ratios become rates. A playlist of 5 songs runs 20 minutes. Divide to find the unit rate: 4 minutes for one song.',do:'in a; '+seq('pop',ids('q',5),.3,.6)+'; in b @2.6; col q0 acc @3.2; in u1 @3.3; hl q0 @3.4; in ur @4; pulse q0 .05 2.2 @4.6 ~*'},
          {say:'Now scale up. 8 songs times 4 minutes is 32 minutes.',min:5.5,do:'in cc ~.3; '+seq('pop',ids('w',8),.45,0)+'; '+[1,2,3,4,5,6,7].map(k=>`swap cc ${k} @${(k*.45).toFixed(2)} ~.2`).join('; ')+'; swap cc 8 @4 ~.4; pulse cc .04 2.4 @4.6 ~*'},
          {say:'Next you will use ratio tables for percents, which are ratios out of 100.',do:'in nx; pulse cc .04 2.4 ~*; pulse q0 .05 2.2 @.3 ~*; pulse nx .03 2.6 @.5 ~*'}]}],
 check:[{q:'The cue is 2 rose to 3 blue. A bigger stage uses 8 rose lights. How many blue keep the same mood?',c:['12','9','11','6'],why:'8 is 2 × 4, so multiply blue by 4 too: 3 × 4 = 12.'},
        {q:'6 songs take 18 minutes. What is the unit rate?',c:['3 minutes per song','6 minutes per song','24 minutes','108 minutes'],why:'18 ÷ 6 = 3 minutes for one song.'}]},

{id:'pv-argue',teks:'e6.8e',sub:'read',title:'The courtroom argument',
 sum:'Claim, evidence, counterargument and rebuttal, acted out like a trial on a scale.',
 next:'Next: writing your own argument, and using the same moves in ECRs.',
 scenes:[
  {title:'The claim',els:[TAG(),p('ful','M480 296 L440 390 H520 Z',null,{f:'line'}),SCALE([]),u('gv','gavel',830,170,1.2),
    r('cl',190,64,580,96,'bg2',{s:'acc',sw:4}),t('ch',480,96,'CLAIM',24,'acc'),t('ct',480,140,'Schools should start later.',34,'ink'),t('h',480,470,'Your claim = the verdict you want the jury to give',28,'acc',{pt:'Your claim = the verdict\nyou want the jury to give'})],
   ph:[[0,0,'bm',.85],[-60,10,'gv'],[0,-40,'h'],[-250,0,'tag']],
   beats:[{say:'An argument works like a trial. You want the jury to agree with you.',do:'in tag; in ful; pop bm @.3; pop gv @.6; spin gv -25 @1.4 ~.3; spin gv 0 @1.7 ~.2; spin gv -25 @2.2 ~.3; spin gv 0 @2.5 ~.2; in fo @1; in ag @1.2'},
          {say:'The claim is the verdict you want: what you think is true. It has to be something people could disagree with.',do:'pop cl; in ch @.2; in ct @.3; in h @.8; hl cl @2; spin bm -4 @2.6 ~.6; spin bm 4 @3.2 ~.8; spin bm 0 @4 ~.6; spin gv -25 @4.4 ~.3; spin gv 0 @4.7 ~.2; pulse cl .03 2.4 @4.8 ~*'}]},
  {title:'Evidence',els:[TAG(),p('ful','M480 296 L440 390 H520 Z',null,{f:'line'}),
    SCALE([g('e1',-250,-146,[r('e1b',-80,-24,160,48,'a2',{rx:8}),t('e1t',0,9,'EXHIBIT A',27,'bg',{halo:'a2'})]),g('e2',-250,-198,[r('e2b',-74,-24,148,48,'good',{rx:8}),t('e2t',0,9,'EXHIBIT B',27,'bg',{halo:'good'})]),
      g('fz',-250,-96,[u('fzc','cloud',0,0,1.9,'#cbb3d3'),t('fzt',0,-4,'"Everyone\nknows!"',25,'bg',{halo:'#cbb3d3'})])]),
    t('x1',480,70,'EXHIBIT A (made-up): a study of 2,000 students found',27,'a2',{pt:'EXHIBIT A (made-up): a study\nof 2,000 students found'}),t('x2',480,106,'that those who sleep 8+ hours score higher.',27,'a2',{pt:'that those who sleep\n8+ hours score higher.'}),
    t('ok',480,70,'Evidence can be CHECKED, so it has weight',28,'good',{pt:'Evidence can be CHECKED,\nso it has weight'}),t('no',480,108,'"Everyone knows..." weighs nothing: NOT evidence',26,'bad',{pt:'"Everyone knows..." weighs\nnothing: NOT evidence'}),t('cm',40,526,'claim: Schools should start later.',27,'dim',{a:'s'})],
   ph:[[0,40,'bm ful',.85],[0,0,'cm',0],[-250,0,'tag'],[0,30,'x2 no']],
   beats:[{say:'Reasons and evidence are your exhibits: facts, numbers, studies and quotes from experts.',do:'in tag; in ful; in cm; in fo; in ag; in e1 @.4; by e1 0 172 @.6 ~.8; spin bm -7 @1.4 ~.6; in x1 @1.4; in x2 @1.6; pulse e1 .04 1.6 @2.2 ~*'},
          {say:'Good evidence can be checked. Everyone knows is not evidence. Strong arguments give more than one reason, and each reason gets its own evidence.',do:'out x1 ~.4; out x2 ~.4; in ok @.4; in fz @1.4; by fz 0 16 @1.6 ~1; in no @2.6; float fz 6 .7 @2.6 ~1.4; out fz @3.8 ~.6; in e2 @4.8; by e2 0 172 @5 ~.8; spin bm -12 @5.8 ~.6',min:7},
          {say:'These facts are made up for practice. In real writing you would name the source, so a reader could check it.',do:'out ok ~.4; out no ~.4; in x1 @.4; in x2 @.4; hl tag @.4; hl x1 @1; pulse e2 .04 1.6 @1 ~*'}]},
  {title:'The other side',els:[TAG(),p('ful','M480 296 L440 390 H520 Z',null,{f:'line'}),
    SCALE([g('e1',-250,26,[r('e1b',-80,-24,160,48,'a2',{rx:8}),t('e1t',0,9,'EXHIBIT A',27,'bg',{halo:'a2'})]),g('e2',-250,-26,[r('e2b',-74,-24,148,48,'good',{rx:8}),t('e2t',0,9,'EXHIBIT B',27,'bg',{halo:'good'})]),
      g('cw',420,-20,[r('cwb',-85,-44,170,88,'a3',{rx:10}),t('cwt',0,9,'COUNTER',27,'bg',{halo:'a3'})]),g('rw',-390,-78,[r('rwb',-74,-24,148,48,'acc',{rx:8}),t('rwt',0,9,'REBUTTAL',27,'bg',{halo:'acc'})])]),
    t('ca',920,62,'COUNTERARGUMENT',26,'a3',{a:'e'}),t('cb',920,92,'"Later starts cost more\nfor buses."',23,'ink',{a:'e'}),
    t('ra',40,62,'REBUTTAL',26,'acc',{a:'s'}),t('rb',40,92,'"Fewer absences meant more state money,',21,'ink',{a:'s',pt:'"Fewer absences meant\nmore state money,'}),t('rb2',40,118,'enough to pay for the buses." (made up)',21,'ink',{a:'s',pt:'enough to pay for the\nbuses." (made up)'}),
    t('w',480,476,'The rebuttal answers the other side, so the claim still wins',26,'good',{pt:'The rebuttal answers the other side,\nso the claim still wins'}),t('cm',40,526,'claim: Schools should start later.',27,'dim',{a:'s'})],
   ph:[[0,64,'bm ful',.85],[0,0,'cm',0],[-240,-500,'tag'],[-120,20,'ca cb'],[120,14,'ra'],[120,12,'rb',1.25],[120,48,'rb2',1.25],[0,40,'w']],
   beats:[{say:'A strong argument admits what the other side says. That is the counterargument.',do:'in tag; in ful; in cm; in fo; in ag; spin bm -12 ~.01; in ca @.4; in cb @.6; in cw @1; by cw -170 20 @1.1 ~.8; spin bm 9 @2 ~.7; pulse cw .03 2 @2.8 ~*'},
          {say:'Then you answer it with a rebuttal: the reason your claim still wins.',do:'in ra; in rb @.3; in rb2 @.3; in rw @.8; by rw 140 0 @.9 ~.7; spin bm -5 @1.8 ~.7; in w @2.4; pulse rw .04 1.8 @2.6 ~*'}]},
  {title:'Color code it',bg:'page',els:[TAG(),
    l('k1',112,140,112+400,140,'rgba(255,209,102,.4)',{sw:40,cap:'butt'}),l('k2',112,196,112+730,196,'rgba(127,211,230,.4)',{sw:40,cap:'butt'}),l('k3',112,252,112+650,252,'rgba(255,122,162,.4)',{sw:40,cap:'butt'}),l('k4',112,308,112+740,308,'rgba(111,220,140,.4)',{sw:40,cap:'butt'}),
    t('s1',120,150,'Schools should start later.',28,'ink',{a:'s'}),t('s2',120,206,'A study found that students who sleep more score higher.',27,'ink',{a:'s'}),
    t('s3',120,262,'Some people say later starts cost more for buses.',27,'ink',{a:'s'}),t('s4',120,318,'However, fewer absences bring in money for the buses.',27,'ink',{a:'s'}),
    g('pen',112,140,[r('pnb',-8,-60,16,46,'acc',{rx:4}),p('pnt','M-8 -14 L8 -14 L0 0Z',null,{f:'acc'})]),
    ...[['c1','Claim','acc'],['c2','Evidence','a2'],['c3','Counterargument','a3'],['c4','Rebuttal','good']].map(([id,w,f],i)=>g(id,140+i*226,400,[r(id+'b',-107,-26,214,48,f,{rx:20}),t(id+'t',0,8,w,23,'bg',{halo:f})])),
    p('sg1','M118 276 q11 5 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0','a3',{sw:4}),p('sg2','M118 332 q11 5 22 0 t22 0 t22 0 t22 0 t22 0 t22 0','good',{sw:4}),
    t('nx',480,480,'Next: write your own argument',28,'dim')],
   ph:[[220,-8,'c1'],[234,-8,'c2'],[-232,52,'c3'],[-218,52,'c4'],[0,40,'nx'],[-70,-440,'tag']],
   beats:[{say:'When you read an argument, color code it: claim, evidence, counterargument and rebuttal.',do:'in tag; in s1; in s2; in s3; in s4; in pen @.2; draw k1 @.4 ~.7; move pen 512 140 @.4 ~.7; pop c1 @1.1; move pen 112 196 @1.2 ~.3; draw k2 @1.5 ~.9; move pen 842 196 @1.5 ~.9; pop c2 @2.4; move pen 112 252 @2.5 ~.3; draw k3 @2.8 ~.8; move pen 762 252 @2.8 ~.8; pop c3 @3.6; move pen 112 308 @3.7 ~.3; draw k4 @4 ~.9; move pen 852 308 @4 ~.9; pop c4 @4.9; out pen @5.1',min:5.4},
          {say:'Watch out: the counterargument is an opinion too, but it belongs to the other side. Signal words help. Some people say often starts the counterargument, and however often starts the rebuttal.',do:'hl c3; hl s3 @.8; draw sg1 @6.4 ~.8; hl c3 @7; draw sg2 @8.6 ~.8; hl c4 @9.2; float c3 4 1.8 @2 ~4; pulse sg1 .04 1.6 @9.8 ~*'},
          {say:'Next you will write your own argument with all four parts, and use the same moves in your ECRs.',do:'in nx; '+['c1','c2','c3','c4'].map((x,i)=>`float ${x} 5 2 @${(i*.3).toFixed(1)} ~*`).join('; ')}]}],
 check:[{q:'In an argument, what is a rebuttal?',c:['Your answer to the other side\'s point','The other side\'s point','Your first claim','A fact with no opinion'],why:'The counterargument is the other side; the rebuttal answers it.'},
        {q:'Which is the strongest evidence?',c:['A study of 2,000 students from a named university','"Everyone knows it\'s true"','"I just feel it"','A catchy title'],why:'Evidence should be something you can check, like a study with a named source.'}]},

{id:'pv-ecr',teks:'e6.12',sub:'read',title:'Build an ECR sandwich',
 sum:'Claim, two pieces of evidence and an explanation stacked like a sandwich.',
 next:'Next: the same sandwich grows into a full argument essay.',
 scenes:[
  {title:'Turn the question around',bg:'stage',els:[t('ql',120,96,'Q:',30,'a2'),
    g('qa',250,130,[r('qab',-90,-28,180,52,'bg2',{s:'a2',sw:3}),t('qat',0,9,'How does',26,'a2')]),g('qb',480,130,[r('qbb',-115,-28,230,52,'bg2',{s:'acc',sw:3}),t('qbt',0,9,'the character',26,'acc')]),
    g('qc',700,130,[r('qcb',-95,-28,190,52,'bg2',{s:'acc',sw:3}),t('qct',0,9,'change?',26,'acc',{ts:['change?','changes']})]),l('ul',160,172,800,172,'acc',{sw:4}),g('mg',150,190,[c('mgc',0,0,30,null,{s:'acc',sw:6}),l('mgh',21,21,50,50,'acc',{sw:8})]),
    t('al',120,316,'A:',30,'acc'),g('qd',730,350,[r('qdb',-125,-28,250,52,'acc',{rx:10}),t('qdt',0,9,'from shy to brave.',24,'bg',{halo:'acc'})]),
    l('ar',480,190,480,280,'acc',{sw:6,ar:1}),t('w',480,450,'Use the question\'s own words',30,'dim')],
   beats:[{say:'An ECR is a short written answer: one strong paragraph that answers the question and proves it. Read the question twice and underline exactly what it asks you to do.',do:'in ql; pop mg @.4; pop qa @1; move mg 250 190 @1 ~.6; by qa 0 -10 @1.6 ~.25; by qa 0 10 @1.85 ~.25; pop qb @2.4; move mg 480 190 @2.4 ~.6; by qb 0 -10 @3 ~.25; by qb 0 10 @3.25 ~.25; pop qc @3.8; move mg 700 190 @3.8 ~.6; by qc 0 -10 @4.4 ~.25; by qc 0 10 @4.65 ~.25; move mg 150 190 @5.2 ~.5; move mg 800 190 @5.8 ~1.4; out mg @7.2 ~.3; draw ul @6.2 ~1.4; hl qa @7.4; hl qb @7.8; hl qc @8.2; pulse qc .04 2.2 @8.6 ~*',min:9},
          {say:'Start by turning the question around. How does the character change becomes: the character changes from shy to brave.',do:'draw ar; in al @.4; out qa @1 ~.5; move qb 270 350 @1.2 ~1; move qc 500 350 @1.8 ~1; swap qct 1 @2.4; pop qd @3; in w @3.6; hl qd @4.2; float qd 4 2.2 @4.6 ~*'}]},
  {title:'Stack the sandwich',bg:'stage',els:[p('top','M170 140 Q450 60 730 140 V180 H170Z',null,{f:'#d9a55b'}),t('tt',450,165,'CLAIM: she changes from shy to brave',24,'#2a1400',{halo:'#d9a55b'}),
    r('f1',190,196,520,62,'good',{rx:14}),t('ft1',450,236,'"She whispered her lines."',28,'#0b2414',{halo:'good'}),r('f2',190,270,520,62,'a3',{rx:14}),t('ft2',450,310,'"She stepped forward and sang."',28,'#2a0b16',{halo:'a3'}),
    p('bot','M170 346 H730 V380 Q450 420 170 380Z',null,{f:'#d9a55b'}),t('bt',450,372,'EXPLAIN how it proves the claim',24,'#2a1400',{halo:'#d9a55b'}),
    t('l1',760,165,'top bread',28,'dim',{a:'s'}),t('l2',760,268,'filling:',28,'dim',{a:'s'}),t('l2b',760,304,'evidence',28,'dim',{a:'s'}),t('l3',760,375,'bottom bread',28,'dim',{a:'s'}),t('mk',450,440,'Example from a made-up story',28,'dim')],
   ph:[[-20,0,'top tt f1 ft1 f2 ft2 bot bt mk',.82,450,260],[-110,17,'l1'],[-110,0,'l2 l2b'],[-110,-21,'l3']],
   beats:[{say:'Think of a sandwich. The top bread is your claim.',do:'in top; in tt; in l1 @.4'},
          {say:'The filling is two pieces of evidence, quoted from the text.',do:'in f1; in ft1; in f2 @1; in ft2 @1; in l2; in l2b; in mk @1.4; by f1 0 -8 @1.8 ~.3; by f1 0 8 @2.1 ~.3; by f2 0 -8 @2.2 ~.3; by f2 0 8 @2.5 ~.3'},
          {say:'The bottom bread is your explanation: how the evidence proves the claim.',do:'in bot; in bt; in l3 @.4; pulse bot .03 2.4 @1 ~*'}]},
  {title:'Where your thinking shows',bg:'stage',els:[l('base',130,400,830,400,'line',{sw:4}),
    g('qs',240,370,[r('qsb',-150,-30,300,60,'a2',{rx:10}),t('qst',0,8,'"She stepped forward."',25,'bg',{halo:'a2'})]),t('ql',240,440,'QUOTE',26,'a2'),
    ...[['x1','Whispering shows fear.'],['x2','Stepping up shows courage.'],['x3','So she grew from shy to brave.'],['x4','Her actions show the change.']].map(([id,w],i)=>g(id,670,370-i*58,[r(id+'b',-200,-26,400,52,'acc',{rx:10}),t(id+'t',0,8,w,23,'bg',{halo:'acc'})])),
    t('el',670,440,'EXPLAIN: most of your words',26,'acc'),u('rn','person',410,470,.8,'a3'),t('no',480,505,'Never drop a quote and run!',30,'a3'),
    t('s1',240,264,'"For example,\nthe author writes..."',23,'a2'),t('s2',670,120,'"This shows that..."',24,'acc')],
   ph:[[-40,0,'x1 x2 x3 x4 el s2'],[30,0,'qs ql s1'],[0,0,'base',.85]],
   beats:[{say:'Most of your thinking shows up in the explanation, so spend most of your words there. Never drop a quote and run.',do:'draw base; pop qs @.2; in ql @.4; in el @.8; '+seq('pop',['x1','x2','x3','x4'],.55,1)+'; pop rn @4.4; move rn 70 470 @4.9 ~1.1; out rn @5.7 ~.3; in no @6; loop no 6 0 .14 @6.3 ~.8',min:7.2},
          {say:'Sentence starters help: for example, the author writes, and, this shows that. Then explain in your own words what the quote shows about the character.',do:'in s1; hl qs @.4; in s2 @1.6; hl x1 @2.2; '+seq('hl',['x2','x3','x4'],.6,3)+'; '+['x1','x2','x3','x4'].map((x,i)=>`float ${x} 3 2.4 @${(4.8+i*.25).toFixed(2)} ~*`).join('; ')}]},
 {title:'Reread and finish',bg:'stage',els:[...[['l1',150,'#d9a55b','Claim'],['l2',210,'good','Evidence'],['l3',270,'a3','Evidence'],['l4',330,'#d9a55b','Explain']].map(([id,y,f,w])=>g(id,290,y,[r(id+'b',-130,-24,260,48,f,{rx:14}),t(id+'t',0,8,w,26,'#2a1400',{halo:f})])),
    ...[0,1,2,3].map(i=>t('ck'+i,455,160+i*60,'✓',34,'good')),t('rl',716,140,'Reread the question:',24,'dim'),t('q',716,192,'How does the character change?',25,'a2',{pt:'How does the\ncharacter change?'}),
    g('mg',576,184,[c('mgc',0,0,26,null,{s:'acc',sw:5}),l('mgh',18,18,42,42,'acc',{sw:7})]),t('b',716,270,'Did I answer EVERY part?',28,'good',{pt:'Did I answer\nEVERY part?'}),t('kf',716,336,'1 claim · 2 quotes · clear explaining',25,'acc',{pt:'1 claim · 2 quotes ·\nclear explaining'}),t('nx',480,440,'Next: the full argument essay',28,'dim')],
   ph:[[-10,0,'l1 l2 l3 l4 ck0 ck1 ck2 ck3',.8,290,240],[-76,0,'rl q mg'],[-76,20,'b'],[-76,60,'kf'],[0,46,'nx']],
   beats:[{say:'Claim, evidence, evidence, explain. Then reread: did you answer every part of the question? Keep it focused: one claim, two strong quotes, and clear explaining.',do:seq('pop',['l1','l2','l3','l4'],.45,0)+'; '+seq('pop',ids('ck',4),.45,.3)+'; in rl @2.4; in q @2.6; pop mg @3; move mg 856 184 @3.2 ~1.8; in b @4.2; hl q @5; in kf @6.4; '+seq('hl',['l1','l2','l3','l4'],.3,6.6)+'; float mg 5 2 @5.2 ~*',min:8},
          {say:'Next you will use the same sandwich to build a full argument essay.',do:'in nx; '+['l1','l2','l3','l4'].map((x,i)=>`float ${x} 3 2.2 @${(.3+i*.2).toFixed(1)} ~*`).join('; ')}]}],
 check:[{q:'Where does most of your thinking show up in an ECR?',c:['The explanation of how the evidence proves the claim','Copying the longest quote','Repeating the question','A fancy title'],why:'The explanation shows your thinking; a quote alone does not.'},
        {q:'What is the first sentence of a strong ECR?',c:['A claim that uses the question\'s words','A quote from the text','A question for the reader','A summary of the whole story'],why:'Turn the question around into your claim first.'}]},

{id:'pv-craft',teks:'e6.9',sub:'read',title:'The author\'s craft: words with a purpose',st:'The author\'s craft',
 sum:'Personification, simile, metaphor and hyperbole, tone versus mood, and point of view, in a gothic house.',
 next:'Next: explaining how craft helps the author\'s purpose, in ECR answers.',
 scenes:[
  {title:'A house that groans',bg:'gothic',ph:[[0,40,'sc']],els:[g('hs',480,470,[p('hr','M-170 -170 L0 -270 L170 -170Z',null,{f:'#2c1f36'}),r('hb',-150,-172,300,172,'#3a2a44',{rx:4}),r('wn1',-115,-140,56,62,'acc',{rx:4,o:.9}),r('wn2',59,-140,56,62,'acc',{rx:4,o:.9}),r('dr',-26,-80,52,80,'#1a0e1c',{rx:4})]),
    u('sc','rain',840,120,1.4,'#5d6b7e'),p('wd','M640 280 q30 -14 60 0 t60 0 M660 310 q30 -14 60 0 t60 0','dim',{sw:4}),
    ...[0,1,2].map(i=>l('cw'+i,548+i*14,320,570+i*14,370,'bg',{sw:5})),
    t('s1',480,62,'The old house groaned and sighed',34,'ink'),t('s2',480,106,'as the storm clawed at its windows.',34,'ink'),
    t('w1',200,250,'groaned',32,'a3'),t('w2',200,300,'sighed',32,'a3'),t('w3',820,384,'clawed',32,'a3'),t('pz',480,520,'PERSONIFICATION: human traits or actions for things',26,'acc')],
   beats:[{say:'Authors choose every word on purpose. Figurative language says more than the plain words do.',do:'pop hs; in sc @.8; float sc 5 2.6 @1.4 ~*; pulse wn1 .06 .7 @1.6 ~*'},
          {say:'Read this: the old house groaned and sighed as the storm clawed at its windows.',do:'in s1; in s2 @1.2; spin hs -2 @1 ~.5; spin hs 2 @1.5 ~.6; spin hs 0 @2.1 ~.5; move sc 760 200 @2.4 ~1.2; draw wd @2.6; loop wd -60 0 .8 @3 ~*; '+seq('draw',['cw0','cw1','cw2'],.15,3.4)},
          {say:'A house cannot groan, and a storm cannot claw. Giving human traits or actions to things is personification.',do:'pop w1; spin hs -2 @.2 ~.4; spin hs 0 @.6 ~.4; pop w2 @.5; pop w3 @1.4; hl cw1 @1.6; in pz @2.4; pulse pz .03 2.4 @3 ~*'}]},
  {title:'Three more tools',bg:'gothic',els:[
    g('sv',150,150,[r('bub',-110,-34,110,52,'ink',{rx:20}),t('bt',-55,0,'"Hush."',24,'bg',{halo:'ink'}),p('cr','M30 30 V-20 a30 30 0 0 1 60 0 V30Z',null,{f:'#5a5a6a'}),l('crx',60,-14,60,14,'bg',{sw:4}),l('cry',50,-4,70,-4,'bg',{sw:4}),l('lk',2,-8,26,-8,'a2',{sw:3,ar:1,dash:'4 4'})]),
    ...[0,1,2].map(i=>c('fr'+i,166+i*26,120,4,'#cfeeff')),
    g('seag',0,0,[p('sea',sine(30,330,300,7,40),'a2',{sw:5})],{clip:[60,270,200,60]}),u('lp1','lamp',110,240,.6),u('lp2','lamp',210,240,.6),
    p('bm1','M110 252 L80 300 H140Z',null,{f:'rgba(255,209,102,.28)'}),p('bm2','M210 252 L180 300 H240Z',null,{f:'rgba(255,209,102,.28)'}),
    t('ct',150,478,'×{n}',30,'a3',{n0:1,comma:1}),p('tl','M80 400 v30 M92 400 v30 M104 400 v30 M116 400 v30 M74 424 L124 406 M140 400 v30 M152 400 v30 M164 400 v30 M176 400 v30 M134 424 L184 406 M200 400 v30 M212 400 v30','a3',{sw:3}),
    t('at',300,132,'SIMILE (like / as)',28,'a2',{a:'s'}),t('ae',300,170,'Her voice was as cold as a crypt.',26,'ink',{a:'s'}),
    t('bt2',300,272,'METAPHOR (one thing IS another)',28,'acc',{a:'s'}),t('be',300,310,'The stage was a sea of light.',26,'ink',{a:'s'}),
    t('ctt',300,412,'HYPERBOLE (huge exaggeration)',28,'a3',{a:'s'}),t('ce',300,450,'I have rehearsed this a million times.',26,'ink',{a:'s'})],
   beats:[{say:'A simile compares with like or as: her voice was as cold as a crypt.',do:'float sv 4 2.4 @1.2 ~*; pulse ae .05 2.8 @1.2 ~*; '+'pop sv; in at @.4; in ae @.8; draw lk @1.4; '+seq('pop',['fr0','fr1','fr2'],.3,2)+'; '+['fr0','fr1','fr2'].map((x,i)=>`float ${x} 4 1.6 @${(2.6+i*.3).toFixed(1)} ~*`).join('; ')},
          {say:'A metaphor says one thing is another: the stage was a sea of light.',do:'float sv 4 2.4 @0.0 ~*; pulse ae .05 2.8 @0.0 ~*; '+'pop lp1; pop lp2 @.2; in bm1 @.5; in bm2 @.6; in seag @.8; loop sea 40 0 1.4 @.8 ~*; in bt2 @.4; in be @1'},
          {say:'Hyperbole is a huge exaggeration: I have rehearsed this a million times.',do:'draw tl ~1.4; in ct @.6; count ct 1 1000000 @.8 ~2.6; in ctt @.4; in ce @1; pulse ct .08 .6 @3.4 ~*'}]},
  {title:'Tone and mood',stack:0,bg:'gothic',els:[u('m1','mask',280,250,2.2,'acc'),u('rd','person',680,260,2.2,'a2'),t('t1',280,390,'TONE',36,'acc'),t('t2',280,430,'the author\'s attitude',26),t('m1t',680,390,'MOOD',36,'a2'),t('m2',680,430,'how YOU feel reading',26),
    u('bk','book',600,300,.6,'ink'),t('sp',480,500,'The groaning house → a tense, spooky mood',28,'a3')],
   beats:[{say:'Tone is the author\'s attitude. Mood is how you feel while you read.',do:'pop m1; in t1; in t2; pop rd @1.4; pop bk @1.6; in m1t @1.4; in m2 @1.4; float m1 5 2.8 @2 ~*'},
          {say:'The groaning house builds a tense, spooky mood. That is the purpose of the craft.',do:'in sp; loop rd 4 0 .14 @.6 ~1.6; loop bk 4 0 .14 @.6 ~1.6; pulse sp .03 2.4 @2.4 ~*'}]},
  {title:'Who is telling it?',bg:'gothic',els:[u('sp1','person',190,320,1.8,'acc'),g('bub',300,170,[r('bb',-150,-34,300,60,'ink',{rx:24}),p('bbt','M-70 26 L-100 60 L-40 26Z',null,{f:'ink'}),t('a',0,7,'"I crept up the stairs."',24,'bg',{halo:'ink'})]),
    t('al',230,470,'first person: I, me',28,'acc'),p('stp','M560 450 H620 V410 H680 V370 H740 V330 H800 V290 H860 V250 H900','line',{sw:6}),u('cl','person',590,420,.9,'a2'),
    g('eye',560,170,[p('ew','M-40 0 Q0 -30 40 0 Q0 30 -40 0Z',null,{f:'ink'}),c('ep',0,0,11,'#2a1430')]),t('b',730,110,'"She crept up the stairs."',28,'a2'),t('bl',730,510,'third person: he, she, they',28,'a2'),
    t('nx',480,40,'Next: explain the craft in your ECRs',24,'dim')],
   beats:[{say:'Point of view is a choice too. First person uses I: the one telling the story is in it.',do:'pop sp1; pop bub @.6; in al @1.4; float bub 4 2.4 @2 ~*'},
          {say:'Third person uses he, she or they: the storyteller watches from outside.',do:'pop eye; draw stp @.4; pop cl @.8; in b @.8; move cl 650 340 @1.4 ~1; move cl 770 260 @2.4 ~1; move cl 870 220 @3.4 ~.8; in bl @1.8; float eye 3 2 @2 ~*'},
          {say:'Next you will explain how choices like these help the author\'s purpose, right in your ECR answers.',do:'float bub 4 2.4 @0.5 ~*; pulse bl .05 2.8 @0.5 ~*; '+'in nx; pulse sp1 .03 2.4 @.4 ~*'}]}],
 check:[{q:'"The wind whispered through the trees." What kind of figurative language is this?',c:['Personification','Simile','Hyperbole','First person'],why:'Wind cannot whisper; that is a human action given to a thing.'},
        {q:'What is the difference between tone and mood?',c:['Tone is the author\'s attitude; mood is how the reader feels','They mean exactly the same thing','Mood is the author\'s attitude; tone is how the reader feels','Tone is the setting; mood is the plot'],why:'Tone belongs to the author, mood to the reader.'}]},

{id:'pv-plays',teks:'e6.8b',sub:'read',title:'Reading a play and a poem',st:'A play and a poem',
 sum:'Stage directions show what characters really feel, and line breaks make a poem pause.',
 next:'Next: explaining how these choices create meaning, in your ECRs.',
 scenes:[
  {title:'Words and actions',bg:'stage',els:[t('d',100,84,'MAX:',26,'acc',{a:'s'}),t('sd',180,84,'(Looking at his shoes.)',26,'a3',{a:'s'}),t('dl',540,84,'"Sure. I\'ll sing the solo."',26,'ink',{a:'s'}),
    u('mx','person',330,400,1.8,'a2'),u('co','person',700,400,1.8,'a3'),t('mxn',282,446,'Max',28,'dim',{a:'e'}),
    g('bub',500,215,[r('bubr',-195,-38,390,70,'ink',{rx:30}),p('bubt','M-90 30 L-110 62 L-60 30Z',null,{f:'ink'}),t('bubx',0,8,'"Sure. I\'ll sing the solo."',28,'bg',{halo:'ink'})]),
    l('ad',680,100,600,172,'ink',{sw:3,ar:1}),l('as',246,132,312,318,'a3',{sw:3,ar:1}),
    r('dark',0,0,960,540,'rgba(0,0,0,.6)',{rx:0}),t('att',480,300,'(A dark attic at midnight.)',30,'a3'),
    t('k1',250,512,'dialogue = spoken',25,'ink'),t('k2',650,512,'(stage directions) = acted, never spoken',25,'a3'),t('mxw',480,150,'Words say YES. Actions say NERVOUS.',30,'good')],
   ph:[[-400,34,'dl'],[0,8,'mxw'],[-150,30,'ad'],[-60,0,'co'],[230,-40,'k1'],[-170,0,'k2']],
   beats:[{say:'Playwrights show feelings in two ways: what characters say, and what they do. Stage directions can also set the scene, like a dark attic at midnight.',do:'in d; in sd @.2; in dl @.4; pop mx @1; in mxn @1; pop co @1.4; in dark @5.4 ~.8; in att @5.8; out att @8 ~.5; out dark @8.2 ~.8',min:9.2},
          {say:'Dialogue is spoken. Stage directions, in parentheses, are never said out loud.',do:'draw ad; pop bub @.4; in k1 @.6; draw as @2; spin mx 14 @2.4 ~.6; by mx 0 8 @2.4 ~.6; in k2 @2.6'},
          {say:'Max says yes. But the stage direction says he looks at his shoes. His words and actions do not match, so he is really nervous.',do:'hl bub; hl sd @1.6; hl mx @2.2; out ad @2.6 ~.4; out as @2.6 ~.4; loop mx 3 0 .18 @2.6 ~2.2; pop mxw @3.2; float co 4 2.4 @3.6 ~*; pulse mxw .03 2.6 @4 ~*'}]},
  {title:'Act it out in your head',els:[u('mx','person',480,330,2.6,'a2'),u('sp','lamp',480,80,1.2),p('cone','M462 102 L360 440 L600 440 L498 102Z',null,{f:'rgba(255,209,102,.22)',o:0}),t('t',480,500,'Stage directions are clues about mood',30,'acc')],
   beats:[{say:'When you read a play, act out the stage directions in your head. They are clues about how a character feels.',do:'float mx 4 2.6 @2.9 ~*; pulse cone .04 2.2 @2.9 ~*; '+'pop sp; in cone @.6; pop mx @1; by mx 0 20 @2 ~.6; in t @2.4'+'; pulse t .03 2.6 @2.9 ~*'}]},
  {title:'A poem\'s white space',bg:'page',els:[t('p1',220,130,'The curtain falls.',36,'ink',{a:'s'}),t('p2',220,200,'Silence.',36,'ink',{a:'s'}),
    r('gap',200,222,330,66,'rgba(127,211,230,.14)',{s:'a2',sw:2,rx:10}),t('gpl',365,265,'white space: pause',25,'a2'),t('p3',220,330,'Then',36,'ink',{a:'s'}),t('p4',380,395,'applause.',40,'acc',{a:'s'}),
    g('eye',140,120,[p('eyw','M-26 0 Q0 -20 26 0 Q0 20 -26 0Z',null,{f:'ink'}),c('eyp',6,0,8,'#2a1430')]),p('br1','M190 98 Q172 98 172 118 V190 Q172 210 190 210','a2',{sw:4}),p('br2','M190 298 Q172 298 172 318 V388 Q172 408 190 408','a2',{sw:4}),
    t('k',620,170,'line break = often a pause',24,'a2',{a:'s',pt:'line break =\noften a pause'}),t('k2',620,240,'alone on a line =',25,'a2',{a:'s'}),t('k3',620,272,'full attention',24,'a2',{a:'s'}),t('st',480,470,'Stanzas group ideas, like scenes in a play',26,'dim')],
   ph:[[-40,0,'k'],[-40,24,'k2 k3']],
   beats:[{say:'Poets use shape the same way. A line break often signals a pause.',do:'pulse gap .06 2.2 @2 ~*; '+'in p1; pop eye @.2; move eye 140 190 @1 ~.6; in p2 @1; in gap @1.8; move eye 140 255 @2 ~.6; in gpl @2.2; in k @2.4; pulse eye .1 .9 @2.6 ~*'},
          {say:'A word alone on a line gets all your attention. Here the pause before applause builds suspense.',do:'float eye 6 1.4 @2 ~*; pulse p4 .06 2 @3 ~*; '+'in p3; move eye 140 320 @.2 ~.5; in k2 @.4; in k3 @.4; move eye 140 385 @1.6 ~.4; pop p4 @1.6; grow eye 1.35 @1.8 ~.4; hl p4 @2.6; grow eye 1 @3.6 ~.4'},
          {say:'Stanzas group ideas, like scenes in a play. When a stanza ends, the poet is often moving to a new idea or a new feeling.',do:'move eye 140 255 @2.3 ~.6; move eye 140 385 @6.5 ~.8; move eye 140 190 @7.9 ~.8; pulse gap .06 2.2 @2.3 ~*; '+'draw br1 ~.8; draw br2 @.6 ~.8; in st @1; move eye 140 120 @3 ~1; move eye 140 320 @5 ~1; float eye 4 2 @6.4 ~*'}]},
  {title:'Watch the clues',bg:'stage',els:[r('pa',110,90,340,250,'bg2',{s:'a3',sw:3}),u('pm','person',280,250,1.4,'a2'),t('pl',200,260,'(',96,'a3'),t('pr',360,260,')',96,'a3'),
    r('pb',510,90,340,250,'bg2',{s:'a2',sw:3}),l('q1',550,140,760,140,'ink',{sw:8}),l('q2',550,180,710,180,'ink',{sw:8}),r('qg',540,200,236,60,'rgba(127,211,230,.14)',{rx:8}),l('q3',550,290,640,290,'acc',{sw:8}),
    g('eye',812,140,[p('eyw','M-26 0 Q0 -20 26 0 Q0 20 -26 0Z',null,{f:'ink'}),c('eyp',6,0,8,'#2a1430')]),t('a',280,385,'Plays: watch the directions',26,'acc',{pt:'Plays: watch\nthe directions'}),t('b',680,385,'Poems: watch the white space',26,'a2',{pt:'Poems: watch\nthe white space'}),t('nx',480,450,'Next: explain these choices in your ECRs',26,'dim'),t('ak',480,500,'What does this choice make me notice, or feel?',25,'good',{pt:'What does this choice make me\nnotice, or feel?'})],
   ph:[[40,0,'pa pm pl pr a',.8,280,215],[-40,0,'pb q1 q2 qg q3 eye b',.8,680,215],[0,10,'nx'],[0,20,'ak']],
   beats:[{say:'So: in plays, watch the directions. In poems, watch the white space. Next you will explain how these choices create meaning, in your ECRs. Ask yourself: what does this choice make me notice, or feel?',do:'float pa 3 2.6 @4.2 ~*; float pb 3 3 @4.2 ~*; '+'pop pa; pop pm @.3; pop pl @.8; pop pr @1; in a @1; spin pm 14 @1.6 ~.6; pop pb @2.4; draw q1 @2.6 ~.5; draw q2 @3 ~.5; in qg @3.4; draw q3 @3.6 ~.4; in b @3.6; pop eye @4; move eye 812 180 @4.4 ~.6; move eye 812 230 @5.2 ~.5; pulse eye .12 .8 @5.8 ~1.6; move eye 812 290 @7.6 ~.5; in nx @8.6; in ak @11; pulse pl .1 1.2 @9 ~*; pulse pr .1 1.2 @9.2 ~*; float eye 4 1.8 @9 ~*'}]}],
 check:[{q:'MAX: (Smiling and bouncing on his toes.) "Okay, I guess." How does Max feel?',c:['Excited, even though his words sound unsure','Bored, because he said "I guess"','Angry','Too tired to answer'],why:'The stage directions show excitement. Actions often tell more than the words.'},
        {q:'What does a line break in a poem usually do?',c:['It makes the reader pause','It ends the poem','It starts dialogue','It names the speaker'],why:'A break is a pause; the word left alone gets extra attention.'}]},

{id:'pv-latam',teks:'ss.lat',sub:'ss',title:'Latin America in layers',
 sum:'Map layers: the land, the early civilizations and the languages, with the 1494 line that split them.',
 next:'Next: Europe, where the colonizers came from.',
 scenes:[
  {title:'Layer 0: the region',stack:0,bg:'gothic',ph:[[-540,90,'lat la1 la2 lsp lpt'],[-80,-20,'l3'],[-165,-80,'l4'],[-130,6,'n']],els:[p('mx',LA.mx,'a2',{sw:3,f:'#3a5a4a'}),p('ca',LA.ca,'a2',{sw:3,f:'#3a5a4a'}),...[[480,180,26,12],[528,200,16,8],[566,214,12,6]].map(([x,y],i)=>c('is'+i,x,y,[14,9,7][i],'#3a5a4a',{s:'a2',sw:2})),p('sa',LA.sa,'a2',{sw:3,f:'#3a5a4a'}),
    t('l1',380,72,'Mexico',28,'ink',{a:'s'}),t('l2',370,300,'Central America',28,'ink',{a:'e'}),t('l3',600,170,'Caribbean',28,'ink',{a:'s'}),t('l4',760,470,'South America',28,'ink',{pt:'South\nAmerica'}),t('n',850,522,'simplified map',24,'dim'),
    t('lat',840,290,'Latin',30,'acc'),l('la1',826,304,786,346,'acc',{sw:4,ar:1}),l('la2',854,304,874,382,'acc',{sw:4,ar:1}),t('lsp',772,372,'Spanish',28,'a3'),t('lpt',868,416,'Portuguese',28,'a2')],
   beats:[{say:'Latin America is a region, not one country: Mexico, Central America, the Caribbean islands and South America.',do:'draw mx; in l1 @.4; draw ca @.8; in l2 @.8; in is0 @1.4; in is1 @1.4; in is2 @1.4; in l3 @1.4; draw sa @2 ~1.2; in l4 @2.4; in n; pulse sa .03 2.6 @3.4 ~*'},
          {say:'It is called Latin America because most people there speak Spanish or Portuguese, languages that grew out of Latin.',do:'pop lat @.6; draw la1 @1.2; draw la2 @1.4; in lsp @1.8; in lpt @2; hl lat @3; hl mx @3.6; hl sa @4; pulse lat .05 1.8 @4.6 ~*'}]},
  {title:'Layer 1: the land',stack:0,bg:'gothic',els:[p('mx',LA.mx,null,{f:'#3a3a4a'}),p('ca',LA.ca,null,{f:'#3a3a4a'}),p('sa',LA.sa,null,{f:'#3a3a4a'}),
    p('an','M478 318 L494 360 L506 404 L520 450 L532 500 L540 528','#b9a07a',{sw:14}),p('am','M530 300 Q600 290 650 325 Q620 370 560 360 Q520 345 530 300Z',null,{f:'#2f7a46'}),p('ar','M520 322 Q580 330 648 322','a2',{sw:5}),
    ...[[486,340],[500,385],[514,428],[527,475]].map(([x,y],i)=>p('pk'+i,`M${x-12} ${y+8} L${x} ${y-12} L${x+12} ${y+8}Z`,null,{f:'#e8dcc0',px:x,py:y})),...[0,1,2].map(i=>c('fw'+i,526+i*36,323+(i%2)*3,4,'#bfe6ff')),
    u('cl','cloud',400,370,.6,'#c9d4e2',{idle:0}),t('la',462,470,'Andes: longest range on land',24,'#d9c39a',{a:'e'}),t('lr',940,245,'Amazon: largest rainforest',26,'good',{a:'e',pt:'Amazon:\nlargest rainforest'})],
   ph:[[-236,-30,'lr']],
   beats:[{say:'Layer one is the land. The Andes run along the west side of South America. They are the longest mountain range on land.',do:'pulse an .06 2.2 @1.7 ~*; pulse ca .08 2.6 @1.7 ~*; '+'draw an ~1.6; in la @1.2; pop cl @1.8; float cl 0 5 60 @2.2 ~*; '+[0,1,2,3].map(i=>`pop pk${i} @${(1.6+i*.5).toFixed(1)}; float pk${i} 3 ${(2+i*.3).toFixed(1)} @${(2.4+i*.5).toFixed(1)} ~*`).join('; ')},
          {say:'The Amazon is the largest rainforest on Earth, with the giant Amazon River flowing across it.',do:'pulse an .06 2.2 @1.7 ~*; pulse ca .08 2.6 @1.7 ~*; '+'in am; draw ar @.8; in lr @.8; float cl 0 5 60 ~*'+'; pulse ar .03 2.6 @1.8 ~*; '+[0,1,2].map(i=>`in fw${i} @${(1.4+i*.2).toFixed(1)} ~.3; loop fw${i} 40 0 1.4 @${(1.4+i*.2).toFixed(1)} ~*`).join('; ')}]},
  {title:'Layer 2: early civilizations',stack:0,bg:'gothic',els:[p('mx',LA.mx,null,{f:'#3a3a4a'}),p('ca',LA.ca,null,{f:'#3a3a4a'}),p('sa',LA.sa,null,{f:'#3a3a4a'}),
    p('lk','M206 182 Q262 146 318 182 Q262 214 206 182Z',null,{f:'#2f6fb0'}),u('cn','ship',236,186,.4,'acc',{idle:0}),u('cl','cloud',640,230,.7,'#c9d4e2',{idle:0}),u('pz','castle',260,150,.5,'acc'),t('az',260,110,'Aztec',26,'acc'),t('mc',150,230,'today: Mexico City',25,'dim'),u('py','castle',372,200,.5,'acc'),t('my',372,250,'Maya',26,'acc'),
    p('rd','M492 330 L506 372 L518 414 L530 456 L540 500','#d9c39a',{sw:4,dash:'8 8'}),u('pi','castle',506,410,.5,'acc'),t('in',600,420,'Inca, in the Andes',26,'acc',{a:'s'}),u('rn','person',492,330,.4,'a3'),t('rdl',600,470,'roads and runners',25,'dim',{a:'s'}),
    t('yr',800,100,'before 1500',28,'a2')],
   ph:[[-180,0,'yr'],[-375,0,'in rdl']],
   beats:[{say:'Layer two is the early civilizations, before 1500. The Aztec and the Maya built great cities in Mexico and Central America. The Aztec capital stood where Mexico City is today.',do:'pulse rd .06 2.2 @7.2 ~*; pulse ca .08 2.6 @7.2 ~*; '+'in yr; pop pz @.8; in az @.8; in lk @1; pop cn @1.3; float cn 0 3.2 22 @1.6 ~*; pop cl @2.4; float cl 0 6 70 @2.8 ~*; pop py @2; in my @2; float py 4 2.2 @2.6 ~*; hl pz @4.6; in mc @5.6; pulse lk .06 1.6 @5.6 ~2.4'},
          {say:'High in the Andes, the Inca ruled a huge empire.',do:'pulse rd .06 2.2 @0.0 ~*; pulse ca .08 2.6 @0.0 ~*; '+'pop pi; in in @.4; draw rd @.6 ~1; pop rn @1; in rdl @1.4; move rn 540 500 @1.2 ~2.2; move rn 492 330 @3.4 ~2; pulse in .03 2.6 @1.6 ~*; float cl 0 6 70 ~*; float cn 0 3.2 22 ~*'}]},
  {title:'Layer 3: languages',bg:'gothic',els:[p('mx',LA.mx,null,{f:'#5a3a4a'}),p('ca',LA.ca,null,{f:'#5a3a4a'}),p('sa',LA.sa,null,{f:'#5a3a4a'}),p('br','M590 287 Q616 292 640 312 Q662 328 690 344 L706 372 Q700 394 680 406 Q668 430 650 444 Q628 458 610 470 L592 482Z',null,{f:'#2f6a7a',o:0}),
    l('td',590,60,590,520,'acc',{sw:4,dash:'12 10'}),t('ty',600,90,'1494 treaty line',26,'acc',{a:'s',pt:'1494\ntreaty line'}),t('sp',300,330,'mostly Spanish',28,'a3'),t('pt',940,430,'Brazil: Portuguese',26,'a2',{a:'e',pt:'Brazil:\nPortuguese'}),t('qu',330,500,'Indigenous languages too, like Quechua',25,'ink',{pt:'Indigenous languages too,\nlike Quechua'}),t('nx',780,500,'Next: Europe',25,'dim'),u('sh','ship',900,300,.5,'a2',{pm:[[874,382]]})],
   ph:[[-160,-30,'sh'],[-184,-30,'pt'],[-40,-40,'qu'],[-90,28,'nx']],
   beats:[{say:'Layer three is language. In 1494 a treaty drew a line that split the Americas between Spain and Portugal.',do:'pulse ty .08 2.2 @1.5 ~*; pulse ca .08 2.6 @1.5 ~*; '+'draw td ~1.4; in ty @1'},
          {say:'The line put Brazil\'s coast on Portugal\'s side, and Portugal later settled farther west. That is why Brazilians speak Portuguese. Most other countries speak Spanish.',do:'pulse br .04 2.4 @2.1 ~*; pulse ca .08 2.6 @2.1 ~*; '+'in br; in pt @.6; in sp @1.6; pop sh @.3; move sh 730 352 @.6 ~3.4; float sh 4 2.4 @4 ~*'},
          {say:'Many Indigenous languages, like Quechua, are still spoken too. Next: Europe, where those colonizers came from.',do:'in qu; in nx @2'+'; pulse nx .03 2.6 @2.5 ~*; float sh 4 2.4 ~*'}]}],
 check:[{q:'Why do people in Brazil speak Portuguese?',c:['A 1494 treaty put Brazil on Portugal\'s side','Brazil is next to Portugal','Spain gave Brazil away in 1900','The Inca spoke Portuguese'],why:'The 1494 line put Brazil\'s coast on Portugal\'s side, and Portugal later settled farther west.'},
        {q:'Which early civilization (before 1500) ruled in the Andes mountains?',c:['The Inca','The Aztec','The Maya','The Vikings'],why:'The Aztec and Maya were in Mexico and Central America; the Inca were in the Andes.'}]},

{id:'pv-europe',teks:'ss.eur',sub:'ss',title:'Europe: a peninsula of peninsulas',st:'Europe: peninsulas',
 sum:'Peninsulas made Europeans sailors, a warm current keeps it mild, and ideas spread from it.',
 next:'Next: the Industrial Revolution, up close.',
 scenes:[
  {title:'Water on three sides',bg:'gothic',els:[p('mn',EU.main,null,{f:'#3a3a4a'}),p('ib',EU.ib,null,{f:'#3a3a4a'}),p('it',EU.it,null,{f:'#3a3a4a'}),p('gr',EU.gr,null,{f:'#3a3a4a'}),p('sc',EU.sc,null,{f:'#3a3a4a'}),p('br',EU.br,null,{f:'#3a3a4a'}),
    t('li',260,440,'Iberia',28,'acc'),t('lt',600,470,'Italy',28,'acc'),t('lg',700,420,'Greece',28,'acc',{a:'s'}),t('ls',600,60,'Scandinavia',28,'acc',{a:'s'}),u('sh','ship',150,220,.8),t('n',820,510,'simplified map',25,'dim'),
    t('h',820,120,'peninsula =',26,'a2'),t('h2',820,155,'water on 3 sides',26,'a2')],
   beats:[{say:'Europe is a small continent with a giant coastline. It is a peninsula made of peninsulas.',do:'pulse ib .04 2.2 @0.5 ~*; pulse sc .04 2.6 @0.5 ~*; pulse it .05 2.4 @0.5 ~*; '+'in n; in h; in h2'},
          {say:'A peninsula is land with water on three sides. Spain and Portugal, Italy, Greece and Scandinavia are all peninsulas.',do:'col ib acc; in li; col it acc @1; in lt @1; col gr acc @2; in lg @2; col sc acc @3; in ls @3'},
          {say:'With the sea so close, Europeans became traders, sailors and explorers. Long rivers, like the Rhine and the Danube, carry boats deep inside the continent.',do:'pop sh; by sh 0 220 @.6 ~2'+'; float sh 4 2.6 @2.6 ~*'}]},
  {title:'A warm current',bg:'gothic',els:[p('mn',EU.main,null,{f:'#3a3a4a'}),p('ib',EU.ib,null,{f:'#3a3a4a'}),p('it',EU.it,null,{f:'#3a3a4a'}),p('gr',EU.gr,null,{f:'#3a3a4a'}),p('sc',EU.sc,null,{f:'#3a3a4a'}),p('br',EU.br,null,{f:'#3a3a4a'}),
    p('cur','M80 520 Q120 330 250 260 Q300 200 330 120','a3',{sw:10}),t('ct',130,440,'warm ocean\ncurrent',26,'a3',{a:'s'}),r('qbk',190,478,580,42,'rgba(0,0,0,.65)',{rx:14}),t('q',480,507,'Far north, but milder than much of Canada',26,'ink')],
   beats:[{say:'Europe is far north, as far north as Canada. So why are cities like London milder than much of Canada?',do:'pulse ib .04 2.2 @0.5 ~*; pulse br .06 2.6 @0.5 ~*; pulse q .03 2.8 @0.5 ~*; '+'in qbk; in q'},
          {say:'A warm ocean current flows from near the Gulf of Mexico across the Atlantic, and it keeps western Europe milder.',do:'pulse ib .04 2.2 @0.0 ~*; pulse br .06 2.6 @0.0 ~*; pulse q .03 2.8 @0.0 ~*; '+'draw cur ~2; in ct @1.4'+'; pulse cur .03 2.6 @2.0 ~*'}]},
  {title:'Ideas that spread',bg:'gothic',els:[p('mn',EU.main,null,{f:'#3a3a4a'}),p('ib',EU.ib,null,{f:'#3a3a4a'}),p('it',EU.it,null,{f:'#3a3a4a'}),p('gr',EU.gr,null,{f:'#3a3a4a'}),p('sc',EU.sc,null,{f:'#3a3a4a'}),p('br',EU.br,null,{f:'#3a3a4a'}),
    g('tmp',760,350,[p('tmr','M-40 -14 L0 -40 L40 -14Z',null,{f:'acc'}),r('tmb',-40,30,80,10,'acc',{rx:1}),...[-30,-10,10,30].map((x,i)=>r('tc'+i,x-4,-12,8,42,'acc',{rx:1}))]),t('g',760,420,'Greece: democracy',24,'acc'),
    p('road','M530 330 L560 270 L640 240 L720 200 L800 190','acc',{sw:5,dash:'10 8'}),p('road2','M520 330 L470 290 L420 300 L360 290','acc',{sw:5,dash:'10 8'}),t('r',520,470,'Rome: laws and roads',24,'acc'),
    u('fc','factory',220,240,.7),t('b',200,120,'Britain: factories',24,'acc'),l('fa',390,180,520,220,'acc',{sw:5,ar:1}),l('fa2',360,130,470,110,'acc',{sw:5,ar:1}),c('fd',390,180,8,'acc'),c('fd2',360,130,8,'acc'),c('rt',530,330,8,'ink',{s:'acc',sw:2})],
   beats:[{say:'Ideas spread from Europe too: democracy from ancient Greece, laws and roads from Rome, and factories from Britain.',do:'col gr acc @.3; pop tmp @.6; in g @.8; col it acc @2.6; draw road @2.8 ~1.4; draw road2 @3.2 ~1.2; in r @3; col br acc @5; pop fc @5.2; in b @5.2; draw fa @5.8; draw fa2 @6; in fd @6.4; in fd2 @6.6; loop fd 130 40 1.4 @6.4 ~*; loop fd2 110 -20 1.4 @6.6 ~*; float tmp 4 2.4 @7 ~*; in rt @3.4 ~.3; move rt 560 270 @3.5 ~.7; move rt 640 240 @4.2 ~.8; move rt 720 200 @5 ~.8; move rt 800 190 @5.8 ~.6; move rt 530 330 @6.6 ~.1; move rt 470 290 @6.8 ~.7; move rt 420 300 @7.5 ~.6; move rt 360 290 @8.1 ~.7',min:9}]},
  {title:'Working together',bg:'gothic',els:[...Array.from({length:12},(_,i)=>u('s'+i,'star',Math.round(480+140*Math.cos(i*Math.PI/6)),Math.round(250+140*Math.sin(i*Math.PI/6)),.55,'acc',{idle:0})),t('eu',480,262,'EU',56,'acc'),t('n',480,440,'27 member countries today',30,'ink'),t('n2',480,474,'(the flag\'s 12 stars are its design, not the number of members)',24,'dim'),t('nx',480,515,'Next: the Industrial Revolution',24,'dim')],
   beats:[{say:'After two world wars, many European countries joined together to trade freely and keep the peace.',do:'pulse eu .06 2.2 @2.2 ~*; float s8 4 1.8 @2.2 ~*; '+seq('pop',ids('s',12),.12,0)+'; in eu @1.6'},
          {say:'Today that group, the European Union, has 27 members. The 12 stars on its flag are just the design, not the number of members. Next, we zoom in on one big idea from Europe: the Industrial Revolution.',do:'pulse eu .06 2.2 @0.0 ~*; float s8 4 1.8 @0.0 ~*; '+'in n; in n2 @1.6; in nx @5; '+ids('s',12).map((x,i)=>`float ${x} 4 2 @${(i*.15).toFixed(2)} ~*`).join('; ')}]}],
 check:[{q:'What is a peninsula?',c:['Land with water on three sides','Land with water all around','A mountain range','A big lake'],why:'Italy, Spain and Greece are peninsulas: water on three sides.'},
        {q:'Why is western Europe milder than much of Canada at the same latitude?',c:['A warm ocean current','It is closer to the equator','It has more mountains','It has more forests'],why:'A warm Atlantic current carries heat toward western Europe.'}]},

{id:'pv-industrial',teks:'ss.eur',sub:'ss',title:'Why the Industrial Revolution began in Britain',st:'Industrial Revolution',
 sum:'Coal, iron, rivers and ports, and money and cotton from trade and colonies: the recipe that started the factories.',
 next:'Next: Russia, the largest country on Earth.',
 scenes:[
  {title:'From hands to machines',bg:'gothic',els:[u('pp','person',220,300,2),r('cloth',260,330,20,60,'a2',{rx:3}),u('gr','gear',650,300,2.4,'acc'),u('gr2','gear',768,226,1.4,'a3'),l('ar',340,300,520,300,'acc',{sw:8,ar:1}),
    ...[0,1,2].map(i=>r('cl'+i,610+i*40,400,32,40,'a2',{rx:3})),t('a',220,440,'by hand',30),t('b',680,480,'by machine',30,'acc'),t('y',480,90,'1700s: the Industrial Revolution',34,'acc')],
   beats:[{say:'For thousands of years, people made almost everything by hand. Then, in the 1700s, machines changed everything.',do:'pop pp; in a; pop cloth @.4; grow cloth 1.15 @.6 ~2.4; draw ar @2; pop gr @2.6; pop gr2 @2.8; spin gr 360 @2.6 ~*; spin gr2 -600 @2.8 ~*; in b @2.6'},
          {say:'That change is called the Industrial Revolution: factories, steam engines, and machines making goods fast.',do:'in y; spin gr 1440 ~*; spin gr2 -2400 ~*; '+seq('pop',['cl0','cl1','cl2'],.5,.6)}]},
  {title:'The recipe',bg:'gothic',ph:[[180,-30,'coal coalt'],[160,-30,'iron iront'],[140,-30,'cot cott'],[-320,90,'coins coint'],[-20,90,'shp shpt'],[-150,0,'fc sm0 sm1 sm2 sm3'],[-180,0,'nb col']],
   els:[u('fc','factory',480,420,1.7),...[0,1,2,3].map(i=>c('sm'+i,531,318,12+i*3,'rgba(154,160,168,.7)')),
    ({...g('coal',120,180,[c('co_1',-16,6,17,'#55555f',{s:'#f2eee6',sw:2}),c('co_2',12,-6,15,'#55555f',{s:'#f2eee6',sw:2}),c('co_3',8,14,12,'#55555f',{s:'#f2eee6',sw:2})]),pm:[[140,410]]}),t('coalt',120,240,'coal',26),{...g('iron',280,180,[r('ir1',-34,-16,68,12,'#9aa0a8',{rx:3}),r('ir2',-34,0,68,12,'#9aa0a8',{rx:3}),r('ir3',-34,16,68,12,'#9aa0a8',{rx:3})]),pm:[[180,410]]},t('iront',280,240,'iron',26),
    u('shp','ship',680,180,.8),t('shpt',680,240,'rivers, ports',25),{...g('coins',840,180,[c('co1',-14,4,16,'acc'),c('co2',10,-6,16,'acc'),c('co3',4,14,16,'acc')]),pm:[[670,290]]},t('coint',840,240,'money',26),
    {...g('cot',440,180,[c('ct1',-14,0,13,'#f2eee6'),c('ct2',8,-8,13,'#f2eee6'),c('ct3',12,10,13,'#f2eee6')]),pm:[[180,410]]},t('cott',440,240,'cotton',26),
    t('h',480,70,'Britain had the ingredients',32,'acc'),r('nb',590,396,340,124,'rgba(0,0,0,.4)',{s:'ink',sw:2,rx:10}),t('col',760,432,'from colonies, where\nenslaved people were\nforced to work',25,'ink')],
   beats:[{say:'Why did it start in Great Britain? It had the right ingredients, like a recipe.',do:'pulse fc .04 2.4 @1.1 ~*; pulse h .04 2.8 @1.1 ~*; '+'in h; pop fc @.6'},
          {say:'Coal to fuel the steam engines, and iron to build machines and rails. Inventors helped too: James Watt made the steam engine much better.',do:'pulse fc .04 2.4 @3.9 ~*; pulse h .04 2.8 @3.9 ~*; '+'pop coal; in coalt; pop iron @1; in iront @1; move coal 470 380 @2.4 ~1; out coal @3.2 ~.3; move iron 490 380 @2.8 ~1; out iron @3.6 ~.3; out coalt @2.1 ~.3; out iront @2.5 ~.3'},
          {say:'Rivers and ports to ship goods, and money from trade to build the factories.',do:'pop shp; in shpt; by shp -40 0 @.4 ~1.4; pop coins @1.2; in coint @1.2; move coins 500 380 @2.2 ~1; out coins @3 ~.3; out coint @2.2'},
          {say:'Some of that money, and the cotton for the mills, came from colonies, where enslaved people were forced to work without pay.',min:7.5,do:'pop cot; in cott; in nb @2.4 ~.8; in col @2.6 ~.8; move cot 470 380 @5.4 ~1; out cot @6.2 ~.3; out cott @5.4; '+[0,1,2,3].map(i=>`in sm${i} @${(6+i*.35).toFixed(2)} ~.2; loop sm${i} ${10+i*4} -120 2.2 @${(6+i*.35).toFixed(2)} ~*`).join('; ')}]},
  {title:'Cities grow',bg:'gothic',els:[...Array.from({length:8},(_,i)=>l('hs'+i,140+i*92,470,140+i*92,470-120-((i*37)%5)*34,'#5a4a5a',{sw:62,cap:'butt'})),u('fc','factory',480,170,1),
    ...[0,1,2,3].map(i=>u('wk'+i,'person',-30-i*50,440,.6,'a2')),t('a',480,70,'Farms → factories → crowded cities',32,'acc'),t('b',480,520,'New laws later protected child workers',26,'a2')],
   beats:[{say:'Factories pulled people off farms and into cities. Cities grew crowded and smoky, fast.',do:'in a; pop fc @.2; '+ids('hs',8).map((id,i)=>`draw ${id} @${(.4+i*.3).toFixed(1)} ~1.6`).join('; ')+'; '+[0,1,2,3].map(i=>`move wk${i} ${300+i*110} 440 @${(.6+i*.4).toFixed(1)} ~2.6`).join('; ')},
          {say:'Children worked in factories too, which led to new laws to protect workers.',do:'pulse a .04 2.4 @1.1 ~*; pulse b .05 2.8 @1.1 ~*; '+'in b; '+[0,1,2,3].map(i=>`float wk${i} 4 ${(1.6+i*.2).toFixed(1)} @${(.4+i*.2).toFixed(1)} ~*`).join('; ')}]},
  {title:'It spreads',stack:0,bg:'gothic',els:[p('br',EU.br,null,{f:'acc'}),p('mn',EU.main,null,{f:'#3a3a4a',o:0}),l('a1',380,170,560,220,'acc',{sw:6,ar:1}),l('a2',330,150,120,120,'acc',{sw:6,ar:1}),
    c('dt1',380,170,9,'acc'),c('dt2',330,150,9,'acc'),u('stm','ship',300,330,.7),t('eu',640,250,'Europe',28),t('us',110,100,'United States',26,'ink',{a:'s'}),t('bl',350,268,'Britain',26,'acc'),t('nx',480,500,'Next: Russia',28,'dim'),t('nm',830,520,'simplified map',27,'dim')],
   beats:[{say:'The new ideas spread across Europe and to the United States, and they still shape how things are made today.',do:'pulse br .08 2.2 @3.2 ~*; pulse a1 .04 2.6 @3.2 ~*; '+'pop br; in bl @.3; in nm; in mn @.4; draw a1 @.6; in eu @1.4; draw a2 @1.8; in us @2.6; in dt1 @1.6; loop dt1 180 50 1.6 @1.6 ~*; in dt2 @2.6; loop dt2 -210 -30 1.6 @2.6 ~*'},
          {say:'Railroads and steamships moved people and goods faster than ever before.',do:'pulse br .08 2.2 @0.0 ~*; pulse a1 .04 2.6 @0.0 ~*; '+'pop stm; by stm -240 0 @.4 ~3.2'},
          {say:'Next, we travel east to Russia, the largest country on Earth.',do:'in nx; float stm 4 2.2 @.4 ~*'}]}],
 check:[{q:'Which was NOT one of Britain\'s ingredients for the Industrial Revolution?',c:['Gold mines in the Alps','Coal','Iron','Ports and rivers'],why:'Britain had coal, iron, rivers and ports, and money and cotton from trade and colonies.'},
        {q:'What happened to cities during the Industrial Revolution?',c:['They grew fast as people came for factory jobs','They emptied out','They moved to the mountains','Nothing changed'],why:'Factories pulled people from farms into cities.'}]},

{id:'pv-russia',teks:'ss.rus',sub:'ss',title:'Russia: a giant across two continents',st:'Russia: a giant',
 sum:'The largest country: the Urals divide it, 11 time zones span it, and 15 republics split apart in 1991.',
 next:'Next: East Asia.',
 scenes:[
  {title:'Biggest on Earth',bg:'gothic',els:[p('ru',RU,'acc',{sw:4,f:'#3a3a4a'}),p('ur','M300 160 L292 220 L306 270 L298 318','#b9a07a',{sw:10}),t('eu',200,260,'Europe',28,'a2'),t('as',600,220,'Asia',32,'a3'),t('ul',300,370,'Ural Mountains',26,'#d9c39a'),t('n',820,520,'simplified map',25,'dim'),
    ...Array.from({length:10},(_,i)=>r('q'+i,560+i*34,400,28,28,i===0?'acc':'#4a3a5a',{rx:4})),t('qt',725,460,'over 1 in every 10 parts of all land',25,'acc')],
   beats:[{say:'Russia is the largest country on Earth. It stretches across two continents, Europe and Asia. It covers more than one tenth of all the land on the planet.',do:'draw ru ~2; in n; in eu @1.6; in as @1.8; hl eu @3; hl as @3.6; '+seq('pop',ids('q',10),.12,6)+'; in qt @7.4; hl q0 @7.8; pulse q0 .1 1.4 @8.6 ~*',min:9.4},
          {say:'The Ural Mountains mark the line between European Russia and Asian Russia.',do:'draw ur; in ul @.8'+'; pulse ul .03 2.6 @1.3 ~*'}]},
  {title:'Eleven time zones',bg:'night',els:[...Array.from({length:11},(_,i)=>r('zb'+i,86+i*70,130,68,290,i%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.13)',{rx:4})),...Array.from({length:11},(_,i)=>l('z'+i,120+i*70,130,120+i*70,420,'dim',{sw:2,dash:'6 8'})),
    t('zl1',120,112,'zone 1',24,'dim'),t('zl11',820,112,'zone 11',24,'dim'),u('sn','sun',150,250,.8),u('mn','sun',830,190,.7,'#ff9a5a'),
    t('m1',150,470,'Moscow: morning',26,'acc'),t('m2',820,470,'Pacific coast: late afternoon',24,'a2',{a:'e'})],
   beats:[{say:'Russia is so wide that it has 11 time zones.',do:seq('in',ids('zb',11),.05,0)+'; '+seq('draw',ids('z',11),.12,0)+'; pop sn @.2; pop mn @.5; float sn 5 2.4 @.8 ~*; float mn 5 2.8 @1 ~*; in zl1 @.2; in zl11 @1.4; pulse zb10 .05 1.2 @1.6 ~*'},
          {say:'When it is morning in Moscow, it is already late afternoon on Russia\'s Pacific coast. Russia touches both the Arctic Ocean and the Pacific Ocean.',do:'hl sn; in m1; by sn 0 -70 @.4 ~*; hl mn @1.6; in m2 @1.6; by mn 0 120 @2 ~*'}]},
  {title:'Cold shapes life',bg:'gothic',els:[p('ru',RU,null,{f:'#3a3a4a'}),p('sib','M300 140 L600 112 L760 100 L880 140 L862 222 L800 252 L700 242 L620 282 L520 292 L400 302 L300 322Z',null,{f:'#a7c7e7',o:0}),
    ...Array.from({length:12},(_,i)=>c('d'+i,140+(i%4)*40,210+Math.floor(i/4)*30,6,'acc')),c('e1',520,250,6,'acc'),c('e2',700,220,6,'acc'),t('pf',640,360,'permafrost: ground that stays frozen',24,'ink'),t('pp',200,350,'most people live here',24,'acc')],
   beats:[{say:'Most of Siberia, in the east, is bitterly cold. Permafrost, ground that stays frozen, makes farming and building hard.',do:'pulse sib .03 2.4 @1.9 ~*; pulse pf .06 2.2 @1.9 ~*; '+'in sib; in pf @1.4'},
          {say:'So most Russians live west of the Urals, in the European part.',do:seq('pop',ids('d',12),.08,0)+'; pop e1 @1; pop e2 @1.1; in pp @1.2'+'; pulse pp .03 2.6 @1.7 ~*'}]},
  {title:'1991: fifteen pieces',bg:'gothic',els:[...Array.from({length:15},(_,i)=>r('p'+i,190+(i%5)*120,156+Math.floor(i/5)*100,110,90,i===4?'acc':'#4a3a5a',{s:'line',sw:2})),t('ru',715,192,'Russia',24,'bg',{halo:'acc'}),
    ...Array.from({length:15},(_,i)=>u('f'+i,'flag',282+(i%5)*120+((i%5)-2)*14,220+Math.floor(i/5)*100+(Math.floor(i/5)-1)*14,.32,['a2','a3','good','acc','ink'][i%5],{idle:0})),
    t('h',440,74,'The Soviet Union: 15 republics',32,'acc'),t('nts',480,110,'(boxes not to scale: Russia was by far the biggest)',23,'dim',{ts:['(boxes not to scale: Russia was by far the biggest)','(closer to scale: Russia was by far the biggest)']}),t('y',480,505,'1991: 15 independent countries',30,'good'),t('nx',800,40,'Next: East Asia',24,'dim')],
   beats:[{say:'Moscow ran the Soviet Union from 1922 to 1991: 15 republics under one government with a command economy, where the government decided what was made.',do:'in h; in nts @.4; '+seq('in',ids('p',15),.08,.6)+'; in ru @1.8; '+seq('hl',ids('p',15).filter(x=>x!=='p4'),.38,2.6)+'; pulse ru .05 1.6 @2.4 ~*'},
          {say:'In 1991 the Soviet Union broke apart. Russia, Ukraine, Kazakhstan and 12 others became independent countries.',do:ids('p',15).map((x,i)=>`by ${x} ${((i%5)-2)*14} ${(Math.floor(i/5)-1)*14} @.6 ~1.2`).join('; ')+'; by ru 28 -14 @.6 ~1.2; '+seq('pop',ids('f',15),.18,1.6)+'; in y @2.4'},
          {say:'So Russia was the biggest of the 15 republics, not the whole Soviet Union. Next you will travel to East Asia.',do:ids('p',15).filter(x=>x!=='p4').map(x=>`grow ${x} .42 @.4 ~1.2`).join('; ')+'; grow p4 1.3 @.4 ~1.2; '+ids('f',15).filter(x=>x!=='f4').map(x=>`out ${x} @.4 ~.6`).join('; ')+'; swap nts 1 @1; hl p4 @1.8; in nx @2; pulse p4 .03 2.6 @2.6 ~*; pulse h .04 2.8 @2.6 ~*; pulse nx .03 2.6 @2.6 ~*'}]}],
 check:[{q:'What mountains divide European Russia from Asian Russia?',c:['The Urals','The Andes','The Alps','The Rockies'],why:'The Ural Mountains mark the line between Europe and Asia.'},
        {q:'Why do most Russians live west of the Urals?',c:['Siberia is very cold, with frozen ground','The east has no land','It is the law','The west has 11 time zones'],why:'Permafrost and cold make farming and building hard in Siberia.'}]},

{id:'pv-waves',teks:'s6.8c',sub:'sci',title:'Waves carry energy, not stuff',st:'Waves carry energy',
 sum:'A rope wave and a spring wave: amplitude, wavelength and frequency morph on screen.',
 next:'Next: Earth\'s layers, where earthquake waves help scientists see inside the planet.',
 scenes:[
  {title:'A rope wave',els:[g('wc',0,0,[p('w',sine(-1200,1440,270,60,240),'a2',{sw:6})],{clip:[110,40,740,440]}),c('dot',480,270,13,'a3'),l('dir',380,440,600,440,'acc',{sw:6,ar:1}),t('dl',490,490,'the wave travels this way',28,'acc'),t('bob',480,110,'this bit of rope just bobs up and down',28,'a3')],
   beats:[{say:'A wave carries energy from place to place, but not the stuff it travels through.',do:'loop w 240 0 1.6 ~*; float dot 60 1.6 @.4 ~*'},
          {say:'Shake a rope up and down. The wave runs along the rope, but each bit of rope only bobs up and down.',do:'draw dir; in dl; in bob @1.2; loop w 240 0 1.6 ~*; float dot 60 1.6 ~*',min:5},
          {say:'That is a transverse wave: the wiggle goes at right angles to the way the wave travels.',do:'hl dot; loop w 240 0 1.6 ~*; float dot 60 1.6 ~*'}]},
  {title:'Amplitude and wavelength',els:[l('mid',110,280,850,280,'line',{sw:2,dash:'8 8'}),p('w1',sine(120,840,280,30,240),'a2',{sw:6}),p('w2',sine(120,840,280,70,240),'acc',{sw:6,o:0}),
    l('amp',180,280,180,140,'a3',{sw:5,ar:1,o:0}),t('al',200,130,'amplitude',28,'a3',{a:'s',o:0}),l('wl',180,470,420,470,'good',{sw:5,ar:1}),t('wll',300,515,'wavelength',28,'good'),t('lo',600,120,'more amplitude = more energy',26,'acc')],
   beats:[{say:'The height from the middle to the top is the amplitude. More amplitude means more energy: a louder sound or a brighter light.',do:'float w2 10 1.6 @2.5 ~*; pulse al .06 2.2 @2.5 ~*; '+'out w1 @.6 ~.6; in w2 @.6; in amp @1.2; in al @1.2; in lo @2'},
          {say:'The distance from one crest to the next is the wavelength.',do:'draw wl; in wll @.6'+'; pulse wll .03 2.6 @1.1 ~*'}]},
  {title:'Frequency',els:[l('mid',110,280,850,280,'line',{sw:2,dash:'8 8'}),g('wclip',0,0,[p('w1',sine(-120,840,280,50,240),'a2',{sw:6}),p('w2',sine(0,840,280,50,120),'a3',{sw:6,o:0})],{clip:[120,180,720,200]}),t('lo',480,120,'low frequency: low note',32,'a2',{ts:['low frequency: low note','high frequency: higher note']}),t('f',480,470,'frequency = waves passing each second',30,'acc')],
   beats:[{say:'Frequency is how many waves pass each second. A faster shake makes more waves each second: higher frequency, shorter wavelength, like a higher note.',do:'pulse f .04 2.4 @3.2 ~*; pulse lo .05 2.2 @3.2 ~*; '+'in f; loop w1 240 0 2 ~2.4; out w1 @2.4 ~.6; in w2 @2.4; loop w2 120 0 1 @2.4 ~*; swap lo 1 @2.8',min:5}]},
  {title:'A spring wave',els:[...Array.from({length:16},(_,i)=>l('s'+i,150+i*44,200,150+i*44,340,'a2',{sw:5})),l('dir',300,420,660,420,'acc',{sw:6,ar:1}),t('k',480,470,'squeeze and stretch along the way it travels',26,'acc'),t('h',480,110,'Longitudinal wave, like sound',34,'ink'),t('nx',480,520,'Next: Earth\'s layers and earthquake waves',24,'dim')],
   beats:[{say:'Push a spring in and out and you get a longitudinal wave: squeezes and stretches that move along the spring.',do:'in h; draw dir @.4; in k @.4; '+Array.from({length:16},(_,i)=>`float s${i} 0 1.4 16 @${(.6+i*.12).toFixed(2)} ~*`).join('; '),min:5},
          {say:'Sound travels this way, so sound needs matter to move through. That is why sound cannot cross empty space, but light can.',do:Array.from({length:16},(_,i)=>`float s${i} 0 1.4 14 @${(i*.09).toFixed(2)} ~*`).join('; ')},
          {say:'Next, Earth\'s layers, where earthquake waves help scientists see inside the planet.',do:'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'A singer hits a higher note, just as loud. What changed?',c:['The frequency went up','The amplitude went up','The wave stopped carrying energy','The wavelength got longer'],why:'Higher pitch means higher frequency. Same loudness means the same amplitude.'},
        {q:'A stadium wave goes around the stands. What travels around?',c:['The energy, not the people','The people','The seats','Nothing moves'],why:'People only stand and sit in place; the wave (energy) travels.'}]},

{id:'pv-energy',teks:'s6.8',sub:'sci',title:'The roller coaster of energy',st:'Roller coaster energy',
 sum:'Potential and kinetic energy trade places on a coaster; the total stays the same.',
 next:'Next: energy at work inside the Earth, driving the rock cycle.',
 scenes:[
  {title:'Up high, then down',els:[p('tr','M90 150 Q250 150 330 300 Q420 470 560 450 Q700 430 760 330 Q800 270 880 270','dim',{sw:8}),u('car','cart',120,124,1),
    l('pe',400,250,400,100,'acc',{sw:44,cap:'butt'}),l('ke',520,250,520,100,'a2',{sw:44,cap:'butt'}),t('pl',400,290,'stored',24,'acc'),t('kl',520,290,'motion',24,'a2'),t('h',460,70,'potential vs kinetic',26,'ink')],
   beats:[{say:'Energy is never made or destroyed. It only changes form.',do:'in h; draw pe 1 ~.8; draw ke 0 ~.1'},
          {say:'At the top of the hill, the car has the most potential energy: energy stored because of its height.',do:'float car 6 1.6 @1.7 ~*; pulse kl .08 2.2 @1.7 ~*; '+'hl car; hl pe @1'},
          {say:'As it races down, potential energy turns into kinetic energy, the energy of motion.',do:'float car 6 1.6 @0.0 ~*; pulse kl .08 2.2 @0.0 ~*; '+'move car 560 424 ~2.6; draw pe .1 ~2.6; draw ke .9 ~2.6',min:4},
          {say:'Climbing the next hill, kinetic energy turns back into potential energy.',do:'move car 820 250 ~2; draw pe .7 ~2; draw ke .25 ~2'+'; float car 4 2.6 @2.0 ~*'}]},
  {title:'The total stays the same',stack:0,els:[l('pe',250,400,250,150,'acc',{sw:60,cap:'butt'}),l('ke',380,400,380,150,'a2',{sw:60,cap:'butt'}),l('ht',510,400,510,150,'a3',{sw:60,cap:'butt'}),
    t('a',250,440,'potential',22,'acc'),t('b',380,440,'kinetic',22,'a2'),t('cc',510,440,'heat, sound',24,'a3'),t('h',680,220,'TOTAL = same',36,'good'),t('w',680,300,'That is why each hill',26),t('w2',680,335,'is a little lower.',26)],
   beats:[{say:'Add the two together and the total stays the same, except a little turns into heat and sound from friction.',do:'pulse h .05 2.4 @2.7 ~*; pulse cc .06 2.6 @2.7 ~*; '+'draw pe .5 @.6 ~1.6; draw ke .42 @.6 ~1.6; draw ht .08 @1.6 ~1; in h @2.2'},
          {say:'That is why each hill on a coaster must be a little lower than the one before.',do:'pulse w .05 2.2 @0.5 ~*; pulse cc .06 2.6 @0.5 ~*; '+'in w; in w2'+'; pulse w .03 2.6 @0.5 ~*'}]},
  {title:'Follow the energy',els:[p('wire','M226 200 H452 M508 200 H780 V400 H680 M600 400 H180 V226','dim',{sw:5}),u('bt','battery',196,200,1.4),
    g('f1',0,0,[p('d1','M186 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M226 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M266 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M306 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M346 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M386 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M426 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M466 200 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0',null,{f:'acc'})],{clip:[232,190,214,20]}),g('f2',0,0,[p('d2','M144 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M184 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M224 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M264 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M304 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M344 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M384 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M424 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M464 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M504 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M544 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M584 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M624 400 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0',null,{f:'acc'})],{clip:[184,390,410,20]}),
    u('bd','bulb',480,206,1.6,'#4a3a3a'),u('bl','bulb',480,206,1.6),p('ray','M440 130 L420 110 M480 118 V90 M520 130 L540 110','acc',{sw:4}),
    c('sw0',600,400,7,'ink'),c('sw1',680,400,7,'ink'),g('swg',600,400,[l('swl',0,0,80,0,'acc',{sw:8})]),t('swt',640,440,'switch',24,'dim'),
    t('l1',194,264,'chemical',24,'ink',{a:'s'}),t('l2',340,178,'electrical',24,'a2'),t('lt',640,150,'light',32,'acc'),t('ht',640,190,'+ heat',26,'a3'),t('cl',480,500,'A circuit must be a closed loop',30,'good'),t('op',480,330,'open: the loop is broken',26,'a3')],
   beats:[{say:'Follow the energy in a flashlight. Chemical energy in the battery becomes electrical energy, then light and heat.',do:'pop bt; in l1 @.3; draw wire @.8 ~1.2; in f1 @1.4; in f2 @1.4; loop d1 40 0 .7 @1.4 ~*; loop d2 -40 0 .7 @1.4 ~*; in l2 @1.6; pop bl @2.4; draw ray @2.8; in lt @3; in ht @3.4'},
          {say:'A circuit has to be a closed loop.',do:'in cl; in sw0; in sw1; in swt @.2; hl swg @.6; loop d1 40 0 .7 ~*; loop d2 -40 0 .7 ~*; pulse cl .03 2 @1.2 ~*',min:3},
          {say:'Open the switch and the bulb goes dark.',do:'spin swg -35 ~.3; out bl @.2 ~.3; out ray @.2 ~.3; out f1 @.2 ~.3; out f2 @.2 ~.3; in op @.5; hl swg @1.2; pulse op .04 1.6 @1.8 ~*',min:4.6}]},
  {title:'Not used up',els:[l('fl',120,440,740,440,'dim',{sw:6}),c('ball',170,140,22,'a3'),...[300,450,600].map((x,i)=>p('h'+i,`M${x} 425 q8 -12 0 -24 q-8 -12 0 -24 q8 -12 0 -24`,'bad',{sw:5})),...[300,450,600].map((x,i)=>t('bm'+i,x,470,'thud',22,'a2')),
    l('ht',770,440,770,240,'acc',{sw:30,cap:'butt'}),l('hb',862,440,862,240,'bad',{sw:30,cap:'butt'}),t('htl',770,472,'height',24,'acc'),t('hbl',866,472,'heat',24,'bad'),
    t('a',480,70,'Energy is never "used up."',40,'acc'),t('b',480,112,'It changes into forms that are harder to use, like heat.',24,'ink'),t('nx',480,515,'Next: energy inside the Earth and the rock cycle',26,'dim')],
   beats:[{say:'So energy is never used up. It just changes into forms that are harder to use, like heat.',min:6,do:'in a; in htl; in hbl; draw ht 1 ~.3; pop ball @.2; move ball 300 418 @.5 ~.7; pop h0 @1.2; in bm0 @1.2; draw ht .6 @1.2 ~.4; draw hb .4 @1.2 ~.4; move ball 375 250 @1.2 ~.6; move ball 450 418 @1.8 ~.6; pop h1 @2.4; in bm1 @2.4; draw ht .35 @2.4 ~.4; draw hb .65 @2.4 ~.4; move ball 525 330 @2.4 ~.5; move ball 600 418 @2.9 ~.5; pop h2 @3.4; in bm2 @3.4; draw ht .15 @3.4 ~.4; draw hb .85 @3.4 ~.4; move ball 650 385 @3.4 ~.4; move ball 700 418 @3.8 ~.4; in b @4.2; '+[0,1,2].map(i=>`loop h${i} 0 -26 1.6 @${(1.6+i*1.2).toFixed(1)} ~*`).join('; ')},
          {say:'Next, you will see energy at work inside the Earth, driving the rock cycle.',do:'in nx; move ball 720 418 ~1.2; draw ht 0 @.4 ~1; draw hb 1 @.4 ~1; pulse hb .05 2.2 @1.5 ~*; '+[0,1,2].map(i=>`loop h${i} 0 -26 1.6 @${(i*.2).toFixed(1)} ~*`).join('; ')}]}],
 check:[{q:'Where does a roller coaster car have the most potential energy?',c:['At the top of the highest hill','At the bottom of the first drop','Halfway down','When it stops at the station floor'],why:'Potential energy comes from height, so the top of the highest hill.'},
        {q:'A ball drops and hits the ground. What happened to its energy?',c:['It changed into sound and heat','It was destroyed','It disappeared into the ball','It turned into more height'],why:'Energy changes form; it is never destroyed.'}]},

{id:'pv-rocks',teks:'s6.10',sub:'sci',title:'The rock cycle never stops',st:'The rock cycle',
 sum:'Earth\'s layers like a peach, and three rock families that keep turning into each other.',
 next:'Next: cells, the building blocks of every living thing.',
 scenes:[
  {title:'Earth in layers',els:[c('cr',400,270,200,'#7a5a3a'),c('mt',400,270,186,'#c0532e'),c('oc',400,270,104,'#e8903a'),c('ic',400,270,52,'acc'),
    t('l1',650,150,'crust: thin skin',26,'#d9b38a',{a:'s'}),t('l2',650,230,'mantle: thick',26,'#ff9a7a',{a:'s'}),t('l3',650,310,'outer core',26,'#ffb36a',{a:'s'}),t('l4',650,390,'inner core',26,'acc',{a:'s'}),t('pc',720,480,'like a peach: skin, fruit, pit',26,'ink')],
   beats:[{say:'Earth is built in layers, like a peach. The thin skin is the crust. The thick fruit is the mantle.',do:'pulse oc .04 2.4 @2.5 ~*; pulse pc .06 2.2 @2.5 ~*; '+'in cr; in l1; in mt @1.6; in l2 @1.6; in pc @2'},
          {say:'The pit is the core: a liquid outer core and a solid inner core.',do:'pulse oc .04 2.4 @1.8 ~*; pulse pc .06 2.2 @1.8 ~*; '+'pop oc; in l3; pop ic @1; in l4 @1'+'; pulse ic .03 2.6 @1.5 ~*'}]},
  {title:'Three rock families',els:[r('ig',360,70,240,90,'bg2',{s:'a3',sw:4}),t('it',480,128,'IGNEOUS',32,'a3'),r('sd',90,360,260,90,'bg2',{s:'acc',sw:4}),t('st',220,418,'SEDIMENTARY',28,'acc'),r('mm',610,360,260,90,'bg2',{s:'a2',sw:4}),t('mt',740,418,'METAMORPHIC',28,'a2'),
    t('d1',480,200,'melt → cool and harden (granite)',26,'ink'),t('d2',250,490,'weather → layers → press (sandstone)',24,'ink',{pt:'weather → layers →\npress (sandstone)'}),t('d3',740,490,'heat + squeeze (marble)',26,'ink')],
   beats:[{say:'Rocks on Earth keep recycling. There are three families of rock.',do:'in ig; in it; in sd @.4; in st @.4; in mm @.8; in mt @.8'},
          {say:'Melt rock into magma, let it cool and harden, and you get igneous rock, like granite.',do:'in d1; hl ig @1'},
          {say:'Weather rock into bits, lay the bits down in layers and press them, and you get sedimentary rock, like sandstone.',do:'pulse sd .05 2.2 @1.8 ~*; pulse mm .05 2.6 @1.8 ~*; pulse ig .05 3 @1.8 ~*; '+'in d2; hl sd @1'},
          {say:'Heat and squeeze any rock deep underground, without melting it, and you get metamorphic rock, like marble.',do:'pulse sd .05 2.2 @1.8 ~*; pulse mm .05 2.6 @1.8 ~*; pulse ig .05 3 @1.8 ~*; '+'in d3; hl mm @1'+'; pulse mm .03 2.6 @1.8 ~*'}]},
  {title:'Many paths',els:[r('ig',360,70,240,90,'bg2',{s:'a3',sw:4}),t('it',480,128,'IGNEOUS',32,'a3'),r('sd',90,360,260,90,'bg2',{s:'acc',sw:4}),t('st',220,418,'SEDIMENTARY',28,'acc'),r('mm',610,360,260,90,'bg2',{s:'a2',sw:4}),t('mt',740,418,'METAMORPHIC',28,'a2'),
    l('x1',400,165,250,350,'acc',{sw:5,ar:1}),l('x2',300,350,450,170,'a3',{sw:5,ar:1}),l('x3',560,165,710,350,'a2',{sw:5,ar:1}),l('x4',660,350,510,170,'a3',{sw:5,ar:1}),l('x5',360,390,600,390,'a2',{sw:5,ar:1}),l('x6',600,420,360,420,'acc',{sw:5,ar:1}),
    t('h',480,262,'any rock\n→ any rock',30,'good'),c('pb',400,165,11,'a3',{s:'ink',sw:2})],
   beats:[{say:'Here is the twist: it is not one fixed order. Any kind of rock can become any other kind.',do:seq('draw',['x1','x2','x3','x4','x5','x6'],.35,0)+'; pop h @2.2; pulse h .04 2 @3 ~*; '+['x1','x2','x3','x4','x5','x6'].map((id,i)=>`hl ${id} @${(2.6+i*.8).toFixed(1)}; pulse ${id} .12 .8 @${(2.6+i*.8).toFixed(1)} ~.8`).join('; ')},
          {say:'Igneous rock can weather into sediment. Sedimentary rock can melt. It is a cycle with many paths.',do:'hl x1; hl x2 @1.6; pop pb; move pb 250 350 @0.4 ~1.2; col pb acc @1.6; move pb 360 390 @1.7 ~.3; move pb 600 390 @2.1 ~1.2; hl x5 @2.1; col pb a2 @3.3; move pb 660 350 @3.4 ~.3; move pb 510 170 @3.8 ~1.2; hl x4 @3.8; col pb a3 @5.0; move pb 400 165 @5.1 ~.3',min:6.2}]},
  {title:'Four Earth systems',els:[p('ring','M480 100 A170 170 0 1 1 479.9 100','dim',{sw:4,dash:'10 10'}),
    p('ch0','M471 91 L489 100 L471 109','dim',{sw:4}),p('ch1','M641 261 L650 279 L659 261','dim',{sw:4}),p('ch2','M489 431 L471 440 L489 449','dim',{sw:4}),p('ch3','M301 279 L310 261 L319 279','dim',{sw:4}),
    u('mo','mountain',360,150,1.1),u('dr','drop',600,150,1.5),u('cl','cloud',600,385,1),u('tr','tree',360,385,1.2),c('pb',360,150,11,'a3',{s:'ink',sw:2}),
    t('a',360,82,'geosphere',25,'#d9c39a'),t('b',600,82,'hydrosphere',25,'a2'),t('cc',600,468,'atmosphere',25,'ink'),t('d',360,468,'biosphere',25,'good'),t('nx',480,520,'Next: cells, in the biosphere',24,'dim')],
   beats:[{say:'The rock cycle touches all four Earth systems: rock, water, air and life.',min:5.4,do:seq('pop',['mo','dr','cl','tr'],.3,0)+'; '+seq('in',['a','b','cc','d'],.3,.15)+'; draw ring @1 ~1; '+seq('in',ids('ch',4),.15,1.6)+'; pop pb @1.9; orbit pb 480 270 170 -135 225 @2.2 ~3.2; '+seq('hl',['b','cc','d','a'],.8,2.8)},
          {say:'Next, you will explore cells, the building blocks of every living thing in the biosphere.',do:'in nx; orbit pb 480 270 170 225 405 ~3.6; hl d @2.6; float cl 4 2.2 @.5 ~*; pulse nx .03 2.6 @1 ~*'}]}],
 check:[{q:'Heat and pressure deep underground change a rock without melting it. What kind of rock forms?',c:['Metamorphic','Igneous','Sedimentary','Lava'],why:'Heat plus squeezing, with no melting, makes metamorphic rock.'},
        {q:'Does the rock cycle always go in the same order?',c:['No, any rock can become any other kind','Yes, always igneous then sedimentary then metamorphic','Yes, but only in volcanoes','Rocks never change'],why:'The rock cycle has many paths.'}]},

{id:'pv-cells',teks:'s6.13',sub:'sci',title:'Cells: the cast of life',
 sum:'Cell theory, a cell as a theater, prokaryotes versus eukaryotes, and who makes their own food.',
 next:'Next: how organisms in an ecosystem depend on each other.',
 scenes:[
  {title:'Cell theory',els:[u('c1','cell',480,260,1.6),u('c2','cell',480,260,1.6,null,{o:0}),t('a',480,90,'1. All living things are made of cells.',30,'acc'),t('b',480,420,'2. Cells are the basic unit of life.',28,'ink'),t('cc',480,470,'3. New cells come from existing cells.',28,'good')],
   beats:[{say:'Every living thing is made of cells. That is the first part of cell theory.',do:'float c1 4 2.4 @0.9 ~*; pulse a .04 2.8 @0.9 ~*; '+'pop c1; in a @.4'},
          {say:'Cells are the basic unit of life, the smallest thing that is alive.',do:'in b'},
          {say:'And new cells come only from cells that already exist. One cell divides into two.',do:'in cc; in c2 @1; by c1 -150 0 @1.2 ~1.4; by c2 150 0 @1.2 ~1.4'+'; float c1 4 2.6 @2.6 ~*'}]},
  {title:'A cell is a theater',els:[u('cl','cell',420,280,3.6),c('nu',456,266,60,null,{s:'acc',sw:6,o:0}),l('ln',490,225,596,166,'acc',{sw:4}),t('nl',700,110,'nucleus = director\'s office',24,'acc'),t('nl2',700,145,'(the DNA instructions)',25,'dim'),
    l('mb',236,330,250,430,'a2',{sw:4}),t('ml',260,465,'membrane = stage door',26,'a2'),t('ml2',260,500,'(decides what goes in and out)',25,'dim')],
   beats:[{say:'Think of a cell as a theater. The nucleus is the director\'s office. It holds the DNA, the instructions.',do:'pulse nu .08 2 @2.3 ~*; pulse nl .05 2.6 @2.3 ~*; '+'pop cl; in nu @.8; draw ln @1; in nl @1.4; in nl2 @1.8'},
          {say:'The cell membrane is the stage door. It decides what comes in and what goes out.',do:'pulse nu .08 2 @1.5 ~*; pulse ml2 .05 2.6 @1.5 ~*; '+'draw mb; in ml @.6; in ml2 @1'+'; pulse ml2 .03 2.6 @1.5 ~*'}]},
  {title:'With or without a nucleus',ph:[[0,-210,'bc'],[0,-247,'p1 p2 p3'],[-450,48,'ek',.7],[-450,30,'e1 e2 e3']],
   els:[u('bc','bacteria',250,260,2),u('ek','cell',700,260,2),t('p1',250,380,'PROKARYOTE',30,'a3'),t('p2',250,420,'no nucleus (bacteria)',25),t('p3',250,460,'memory trick: "pro" sounds like "no"',25,'dim'),
    t('e1',700,380,'EUKARYOTE',30,'good'),t('e2',700,420,'has a nucleus',25),t('e3',700,460,'plants, animals, fungi',25,'dim')],
   beats:[{say:'Some cells have no nucleus at all. They are prokaryotic, like bacteria. Here is a memory trick: pro sounds like no, no nucleus.',do:'float bc 5 2 @2.9 ~*; pulse p2 .05 2.4 @2.9 ~*; '+'pop bc; in p1 @.6; in p2 @1; in p3 @2.4'},
          {say:'Cells with a nucleus are eukaryotic, like the cells in plants, animals and fungi.',do:'pop ek; in e1 @.6; in e2 @1; in e3 @1.6'+'; pulse e3 .03 2.6 @2.1 ~*'}]},
  {title:'Who makes food?',ph:[[80,-10,'sn'],[0,-30,'tr'],[-60,-30,'ms'],[0,-40,'a'],[-80,-40,'b'],[-80,-15,'f']],
   els:[u('sn','sun',150,120,1.2),u('tr','tree',300,330,2.2),u('ms','person',660,330,2,'a2'),t('a',300,460,'AUTOTROPH: makes its own food',24,'good',{pt:'AUTOTROPH:\nmakes its own food'}),t('b',680,460,'HETEROTROPH: eats food',24,'a3',{pt:'HETEROTROPH:\neats food'}),t('f',680,500,'mushrooms too: fungi are not plants',25,'dim',{pt:'mushrooms too:\nfungi are not plants'}),t('nx',480,60,'Next: ecosystems',24,'dim')],
   beats:[{say:'Some organisms make their own food from sunlight. They are autotrophs, like plants.',do:'pop sn; pop tr @.4; in a @1'},
          {say:'Others must eat. They are heterotrophs, like animals, and mushrooms too, because fungi are not plants.',do:'pop ms; in b @.1 ~.4; in f @2.4'},
          {say:'Next you will see how organisms in an ecosystem depend on each other.',do:'float sn 4 2.2 @0.5 ~*; float ms 4 2.6 @0.5 ~*; '+'in nx'+'; pulse nx .03 2.6 @0.5 ~*'}]}],
 check:[{q:'A bacterium has no nucleus. What kind of cell is it?',c:['Prokaryotic','Eukaryotic','A plant cell','An autotroph by definition'],why:'Pro = no nucleus. Bacteria are prokaryotes.'},
        {q:'A mushroom cannot make its own food. It is a:',c:['Heterotroph','Autotroph','Plant','Prokaryote'],why:'It must take in food, so it is a heterotroph. Fungi are not plants.'}]}
];
})();

self.KIDS=self.KIDS||{};self.KIDS.spot={key:'spot',name:'Star',game:'Spotlight HQ',folder:'spotlight',prefix:'AHQ1-',coin:'gems',pro:'she',
  TEKS:window.HQ_TEKS||[],SUBJECTS:window.HQ_SUBJECTS||{},MULT:window.HQ_MULT||{},
  MISSIONS:(window.HQ_MISSIONS||[]).concat(window.HQ_FOCUS_MISSIONS||[]),
  FOCUS:(window.HQ_FOCUS_MISSIONS||[]).filter(m=>m.focus).map(m=>m.id).concat(window.HQ_FOCUS_EXTRA||[]),
  LESSONS:window.HQ_LESSONS||{},SCHOOL:window.HQ_SCHOOL||null,
  PRE:window.HQ_PREREQ||null,TASKS:window.HQ_TASKS||[],WORDS:window.HQ_ASSESS_WORDS||{},
  BANKS:Object.assign({},window.HQ_BANKS||{},window.HQ_TX_BANKS||{},window.HQ_SPACE_BANK?{space:window.HQ_SPACE_BANK}:{}),
  PASSAGES:Object.assign({},window.HQ_PASSAGES||{},window.HQ_LIBRARY_PASSAGES||{},window.HQ_TEST_PASSAGES||{}),
  QITEMS:window.HQ_QITEMS||[],GUIDES:window.HQ_GUIDES||{},
  VIDEOS:window.HQ_VIDEOS||[],VTHEME:window.HQ_VIDEO_THEME||null,BREAKS:window.HQ_BREAKS||[],GEN:(function(){const fmt=n=>Number(n).toLocaleString('en-US');
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function opts(ans,cands,f){const set=[];const add=v=>{if(v==null)return;const k=f?f(v):String(v);if(!set.includes(k)&&set.length<4)set.push(k)};
  add(ans);for(const c of cands)add(c);let g=1;while(set.length<4&&g<40){add(typeof ans==='number'?ans+g*(g%2?1:-1)*(ans>50?10:1):null);g++}
  return set}
let _hs=null;function HS(k,h){_hs=[k,h];return 0}
function mc(q,ans,cands,teks,why,f,art){const k=f?f(ans):String(ans);const c=opts(ans,cands,f);const o={q,c,a:0,teks,why,art,key:k};if(_hs){o.k=_hs[0];o.h=_hs[1];_hs=null}return o}
const nf=v=>{v=Math.round(v*100)/100;return(v<0?'−':'')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:2})};
const sg=v=>v<0?'('+nf(v)+')':nf(v);
const GEN={
  eq(lv){
    const t=pick(lv===1?['add','sub','mul','div']:lv===2?['add','sub','mul','div','dec','write']:['dec','write','word','mul','div','sub']);
    const v=pick(['x','n','y','m','t']);
    if(t==='add'){const a=ri(3,40),x=ri(2,60),b=x+a;return HS('eq.add',[`${v} has ${a} added to it. To get ${v} alone, undo the adding.`,`The opposite of + ${a} is − ${a}. Do it to BOTH sides so the equation stays balanced.`,`${v} = ${b} − ${a}. What is that?`]),mc(`Solve: ${v} + ${a} = ${b}`,x,[b+a,b,a],'m6.9',`Undo + ${a} by subtracting ${a} from both sides: ${v} = ${b} − ${a} = ${x}. Check: ${x} + ${a} = ${b}.`,q=>v+' = '+nf(q))}
    if(t==='sub'){const a=ri(3,40),x=ri(a+1,80),b=x-a;return HS('eq.sub',[`${v} has ${a} taken away from it. Undo the subtracting.`,`The opposite of − ${a} is + ${a}. Add ${a} to BOTH sides.`,`${v} = ${b} + ${a}. What is that?`]),mc(`Solve: ${v} − ${a} = ${b}`,x,[b-a>0?b-a:b+2*a,b,a],'m6.9',`Undo − ${a} by adding ${a} to both sides: ${v} = ${b} + ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='mul'){const a=ri(2,12),x=ri(2,15),b=a*x;return HS('eq.mul',[`${a}${v} means ${a} times ${v}.`,`Undo multiplying by ${a}: divide BOTH sides by ${a}.`,`${v} = ${b} ÷ ${a}. Think: ${a} times what makes ${b}?`]),mc(`Solve: ${a}${v} = ${b}`,x,[b-a,b*a,b+a],'m6.9',`${a}${v} means ${a} × ${v}. Undo it by dividing both sides by ${a}: ${v} = ${b} ÷ ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='div'){const a=ri(2,9),x=a*ri(2,12),b=x/a;return HS('eq.div',[`${v} is being divided by ${a}.`,`Undo dividing by ${a}: multiply BOTH sides by ${a}.`,`${v} = ${b} × ${a}. What is that?`]),mc(`Solve: ${v} ÷ ${a} = ${b}`,x,[b,b+a,b>a?b-a:b+a+1],'m6.9',`Undo ÷ ${a} by multiplying both sides by ${a}: ${v} = ${b} × ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='dec'){const a=ri(11,95)/10,x=ri(12,180)/10,b=Math.round((x+a)*10)/10;return HS('eq.dec',[`Undo + ${nf(a)}: subtract ${nf(a)} from BOTH sides.`,`Write ${nf(b)} − ${nf(a)} with the decimal points lined up, one under the other.`,`Subtract the tenths first, then the ones. Regroup if the top tenths digit is too small.`]),mc(`Solve: ${v} + ${nf(a)} = ${nf(b)}`,x,[Math.round((b+a)*10)/10,Math.round((b-a+1)*10)/10,Math.round((x+0.1)*10)/10],'m6.9',`Subtract ${nf(a)} from both sides. Line up the decimal points: ${nf(b)} − ${nf(a)} = ${nf(x)}.`,q=>v+' = '+nf(q))}
    if(t==='write'){const p=ri(3,9),n=ri(4,12),tot=p*n;return HS('eq.write',[`What is the same for every ticket? The price: $${p}.`,`Price × number of tickets = total cost.`,`The number of tickets is t and the total is $${tot}. Put those into price × tickets = total.`]),mc(`Each ticket costs $${p}. Mia spent $${tot} on t tickets. Which equation fits?`,`${p}t = ${tot}`,[`t + ${p} = ${tot}`,`t ÷ ${p} = ${tot}`,`${tot}t = ${p}`],'m6.9',`Price × number of tickets = total, so ${p}t = ${tot}. (Then t = ${tot} ÷ ${p} = ${n}.)`)}
    const k=ri(3,8),each=ri(4,15),tot=k*each;return HS('eq.word',[`${k} ushers each get the same number, p. So ${k} times p makes ${tot}.`,`Undo multiplying by ${k}: divide BOTH sides by ${k}.`,`p = ${tot} ÷ ${k}. Think: ${k} times what makes ${tot}?`]),mc(`The cast splits ${tot} programs equally among ${k} ushers. How many programs does each usher get? (${k}p = ${tot})`,each,[tot-k,tot*k,each+k],'m6.9',`${k}p = ${tot}, so p = ${tot} ÷ ${k} = ${each}.`,q=>nf(q)+' programs')},
  ineq(lv){
    const t=pick(lv===1?['test','words','graph']:['test','solve','words','graph','solve']);
    if(t==='test'){const a=ri(2,20),b=a+ri(4,25),c=b-a,sym=pick(['>','<']);
      const good=sym==='>'?c+ri(1,6):c-ri(1,Math.min(6,c));
      const bad=[c];{const far=sym==='>'?shuffle([1,2,3,4,5,6,7,8,9].filter(k=>c-k>=0)):shuffle([1,2,3,4,5,6,7,8,9]);bad.push(sym==='>'?c-far[0]:c+far[0],sym==='>'?c-far[1]:c+far[1])}
      return HS('ineq.test',[`Try each choice: put it in for x, then add ${a}.`,`The sum must be ${sym==='>'?'greater than':'less than'} ${b}. Landing exactly on ${b} does not count.`,`The edge is x = ${c}, because ${c} + ${a} = ${b}. You need x to be ${sym==='>'?'bigger':'smaller'} than ${c}.`]),mc(`Which value of x makes  x + ${a} ${sym} ${b}  true?`,good,bad,'m6.9',`Test it: ${good} + ${a} = ${good+a}, and ${good+a} ${sym} ${b} is true. Careful: x = ${c} gives exactly ${b}, which is not ${sym==='>'?'greater than':'less than'} ${b}.`,q=>'x = '+q)}
    if(t==='solve'){const a=ri(2,25),c=ri(3,40),b=c+a,sym=pick(['>','<','≥','≤']);
      return HS('ineq.solve',[`Solve it just like an equation: get x alone.`,`Subtract ${a} from both sides. What is ${b} − ${a}?`,`Now think about the sign: does adding or subtracting the same number on both sides flip it?`]),mc(`Solve:  x + ${a} ${sym} ${b}`,`x ${sym} ${c}`,[`x ${sym} ${b+a}`,`x ${({'>':'<','<':'>','≥':'≤','≤':'≥'})[sym]} ${c}`,`x = ${c}`],'m6.9',`Solve it like an equation: subtract ${a} from both sides. The sign stays the same: x ${sym} ${c}.`)}
    if(t==='words'){const n=ri(10,60),it=pick([[`at least ${n} people must sign up for the play`,`p ≥ ${n}`,[`p ≤ ${n}`,`p > ${n}`,`p < ${n}`],'"At least" means that number or more: ≥.'],[`there are fewer than ${n} seats left`,`s < ${n}`,[`s > ${n}`,`s ≤ ${n}`,`s ≥ ${n}`],'"Fewer than" means less, but not equal: <.'],[`you can bring no more than ${n} props`,`p ≤ ${n}`,[`p ≥ ${n}`,`p < ${n}`,`p > ${n}`],'"No more than" means that number or less: ≤.'],[`the show must run more than ${n} minutes`,`m > ${n}`,[`m < ${n}`,`m ≥ ${n}`,`m ≤ ${n}`],'"More than" means greater, but not equal: >.']]);
      return HS('ineq.words',[`Find the key words in the sentence.`,`"At least" means ≥. "No more than" means ≤. "More than" means >. "Fewer than" means <.`,`Check: does the number ${n} itself count? If it does, the sign has a line under it (≥ or ≤).`]),mc(`Which inequality shows: ${it[0]}?`,it[1],it[2],'m6.9',it[3])}
    const n=ri(-3,9),sym=pick(['>','<','≥','≤']),dot=(sym==='>'||sym==='<')?'open':'closed',dir=(sym==='>'||sym==='≥')?'right':'left';
    const W=300,x0=20,step=26,pos=k=>x0+(k-n+5)*step;let tk='';for(let k=n-5;k<=n+5;k++)tk+=`<line x1="${pos(k)}" y1="36" x2="${pos(k)}" y2="46" stroke="#eadcf5" stroke-width="2"/><text x="${pos(k)}" y="62" fill="#eadcf5" font-size="12" text-anchor="middle">${k<0?'−'+(-k):k}</text>`;
    const px=pos(n),end=dir==='right'?W-4:4;
    const art=`<svg width="${W}" height="70" viewBox="0 0 ${W} 70"><line x1="4" y1="41" x2="${W-4}" y2="41" stroke="#eadcf5" stroke-width="2"/>${tk}<line x1="${px}" y1="22" x2="${end}" y2="22" stroke="#ffd166" stroke-width="5"/><path d="${dir==='right'?`M${W-4} 22 l-10 -7 v14z`:`M4 22 l10 -7 v14z`}" fill="#ffd166"/><circle cx="${px}" cy="22" r="7" fill="${dot==='open'?'#2a1030':'#ffd166'}" stroke="#ffd166" stroke-width="3"/></svg>`;
    const all=['>','<','≥','≤'].map(s=>'x '+s+' '+(n<0?'−'+(-n):n));
    return HS('ineq.graph',[`Look at the circle. Open circle: that number is NOT included (> or <). Filled circle: it IS included (≥ or ≤).`,`Look at the arrow. Pointing right means greater. Pointing left means less.`,`Put the two clues together to pick the sign.`]),mc('Which inequality does this number line show?',all[['>','<','≥','≤'].indexOf(sym)],all,'m6.9',`${dot==='open'?'An open circle means the number itself is NOT included (> or <).':'A closed (filled) circle means the number IS included (≥ or ≤).'} The arrow points ${dir}, so x is ${dir==='right'?'greater':'less'}.`,null,art)},
  ops(lv){
    const t=pick(lv===1?['mulfirst','paren','lr','equiv']:lv===2?['mulfirst','paren','exp','lr','equiv','div']:['exp','big','div','equiv','paren']);
    if(t==='mulfirst'){const a=ri(2,20),b=ri(2,9),c=ri(2,9);return HS('ops.mulfirst',[`Order of operations: multiply and divide before you add and subtract.`,`Do the multiplying first: ${b} × ${c} = ${b*c}.`,`Now add: ${a} + ${b*c} = ?`]),mc(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c],'m6.7',`Multiply before you add: ${b} × ${c} = ${b*c}, then ${a} + ${b*c} = ${a+b*c}.`,nf)}
    if(t==='paren'){const a=ri(2,12),b=ri(2,12),c=ri(2,6),d=ri(1,10);return HS('ops.paren',[`Parentheses go first: ${a} + ${b} = ${a+b}.`,`Next multiply: ${a+b} × ${c} = ${(a+b)*c}.`,`Last, subtract: ${(a+b)*c} − ${d} = ?`]),mc(`(${a} + ${b}) × ${c} − ${d} = ?`,(a+b)*c-d,[a+b*c-d,(a+b)*(c-d),(a+b)*c+d],'m6.7',`Parentheses first: ${a} + ${b} = ${a+b}. Then ${a+b} × ${c} = ${(a+b)*c}. Then − ${d} = ${(a+b)*c-d}.`,nf)}
    if(t==='exp'){const a=ri(2,6),b=ri(2,8),c=ri(2,6);return HS('ops.exp',[`Exponents go first. ${a}² means ${a} × ${a} = ${a*a} (not ${a} times 2).`,`Next multiply: ${b} × ${c} = ${b*c}.`,`Last, add: ${a*a} + ${b*c} = ?`]),mc(`${a}² + ${b} × ${c} = ?`,a*a+b*c,[a*2+b*c,(a*a+b)*c,a*a+b+c],'m6.7',`Exponent first: ${a}² = ${a} × ${a} = ${a*a} (not ${a} × 2). Then ${b} × ${c} = ${b*c}. Then ${a*a} + ${b*c} = ${a*a+b*c}.`,nf)}
    if(t==='lr'){const a=ri(15,40),b=ri(2,10),c=ri(2,10);return HS('ops.lr',[`Adding and subtracting are a tie, so work left to right.`,`First: ${a} − ${b} = ${a-b}.`,`Then: ${a-b} + ${c} = ?`]),mc(`${a} − ${b} + ${c} = ?`,a-b+c,[a-(b+c),a+b+c,a-b-c],'m6.7',`Adding and subtracting are a tie, so go left to right: ${a} − ${b} = ${a-b}, then + ${c} = ${a-b+c}.`,nf)}
    if(t==='div'){const c=ri(2,6),q=ri(2,9),a=ri(2,15),b=c*q;return HS('ops.div',[`Divide before you add.`,`${b} ÷ ${c} = ${q}.`,`Now add: ${a} + ${q} = ?`]),mc(`${a} + ${b} ÷ ${c} = ?`,a+q,[(a+b)/c%1===0?(a+b)/c:a+q+c,a+b+c,a*q],'m6.7',`Divide before you add: ${b} ÷ ${c} = ${q}, then ${a} + ${q} = ${a+q}.`,nf)}
    if(t==='big'){const d=ri(2,4),e=pick([2,4]),c=d+ri(1,2),k=(c-d)*(c-d),b=e*ri(1,4),a=ri(2,20),val=a+b*k/e;return HS('ops.big',[`Parentheses first: ${c} − ${d} = ${c-d}.`,`Exponent next: ${c-d}² is ${k}.`,`Multiply and divide, left to right: ${b} × ${k} = ${b*k}, then ${b*k} ÷ ${e} = ${b*k/e}.`,`Last, add: ${a} + ${b*k/e} = ?`]),mc(`${a} + ${b} × (${c} − ${d})² ÷ ${e} = ?`,val,[a+b*(c-d)*2/e,(a+b)*k/e,a+b*k],'m6.7',`Parentheses: ${c} − ${d} = ${c-d}. Exponent: ${c-d}² = ${k}. Multiply and divide left to right: ${b} × ${k} = ${b*k}, ÷ ${e} = ${b*k/e}. Add: ${a} + ${b*k/e} = ${val}.`,nf)}
    const a=ri(2,9),b=ri(2,9),v=pick(['x','n','y']);return HS('ops.equiv',[`The ${a} outside multiplies EVERYTHING inside the parentheses.`,`First term: ${a} times ${v} is ${a}${v}.`,`Second term: ${a} times ${b}. Then join the two terms with a plus sign.`]),mc(`Which expression is equivalent to ${a}(${v} + ${b})?`,`${a}${v} + ${a*b}`,[`${a}${v} + ${b}`,`${v} + ${a*b}`,`${a+b}${v}`],'m6.7',`Distribute: multiply ${a} by BOTH terms. ${a} × ${v} = ${a}${v} and ${a} × ${b} = ${a*b}.`)},
  int(lv){
    const t=pick(lv===1?['add','compare','abs','lift']:['add','sub','compare','lift','sub','abs']);
    if(t==='add'){const a=ri(2,15),b=ri(2,15);const x=pick([[-a,b],[a,-b],[-a,-b]]),s=x[0]+x[1];return HS('int.add.'+(x[0]<0&&x[1]<0?'s':'d'),x[0]<0&&x[1]<0?[`Both numbers are negative, so you move left twice on the number line.`,`Add the sizes: what is ${a} + ${b}?`,`Both numbers are negative. What sign does the total get?`]:[`The signs are different, so the two numbers pull opposite ways.`,`Subtract the smaller size from the bigger size: what is ${Math.max(a,b)} − ${Math.min(a,b)}?`,a===b?`The sizes are the same, so they cancel each other out.`:`The answer takes the sign of the number that is farther from 0. Which is farther: ${nf(x[0])} or ${nf(x[1])}?`]),mc(`${nf(x[0])} + ${sg(x[1])} = ?`,s,[-s,x[0]-x[1],Math.abs(x[0])+Math.abs(x[1])],'m6.3',x[0]<0&&x[1]<0?`Both negative: add the sizes and keep the negative sign: ${nf(s)}.`:`Different signs: subtract the sizes (${Math.max(a,b)} − ${Math.min(a,b)}) and keep the sign of the bigger size: ${nf(s)}.`,nf)}
    if(t==='sub'){const a=ri(2,15),b=ri(2,15);const x=pick([[a,-b],[-a,b],[-a,-b]]),s=x[0]-x[1];return HS('int.sub',[`Subtracting is the same as adding the opposite.`,`The opposite of ${nf(x[1])} is ${nf(-x[1])}. Rewrite it as ${nf(x[0])} + ${sg(-x[1])}.`,`Now add: same signs add the sizes, different signs subtract them and keep the sign of the bigger size.`]),mc(`${nf(x[0])} − ${sg(x[1])} = ?`,s,[x[0]+x[1],-s,s+2],'m6.3',`Subtracting is adding the opposite: ${nf(x[0])} + ${sg(-x[1])} = ${nf(s)}.`,nf)}
    if(t==='compare'){const xs=[];while(xs.length<4){const v=ri(-15,10);if(!xs.includes(v))xs.push(v)}const mx=Math.max(...xs);return HS('int.compare',[`Picture a number line. Numbers get greater as you move right.`,`Any positive number is greater than any negative number.`,`With two negatives, the one closer to 0 is greater: −2 is greater than −9.`]),mc('Which number is the GREATEST?',mx,xs.filter(v=>v!==mx),'m6.3',`On a number line, the number farthest to the right is greatest. Remember: −2 is greater than −9.`,nf)}
    if(t==='abs'){const a=ri(2,30);return HS('int.abs',[`The bars | | mean absolute value: how far the number is from 0.`,`Distance is never negative.`,`How many steps is it from −${a} to 0?`]),mc(`What is |−${a}| (the absolute value of −${a})?`,a,[-a,0,a+1],'m6.3',`Absolute value is distance from 0, so it is never negative: |−${a}| = ${a}.`,nf)}
    const s=-ri(2,12),up=ri(3,18);return HS('int.lift',[`Below the stage is negative, so the lift starts at ${nf(s)}.`,`Rising means adding: ${nf(s)} + ${up}.`,`It takes ${-s} feet just to reach the stage (0). Does ${up} feet get it past 0, and by how much?`]),mc(`The stage lift starts ${-s} feet BELOW the stage (${nf(s)} ft). It rises ${up} feet. Where is it now?`,s+up,[s-up,up,-(s+up)],'m6.3',`${nf(s)} + ${up} = ${nf(s+up)} ft. ${s+up>0?'Above':s+up<0?'Still below':'Right at'} the stage.`,v=>nf(v)+' ft')},
  ratio(lv){
    const t=pick(lv===1?['unit','simp','pct']:['unit','simp','pct','pctof','table']);
    if(t==='unit'){const r=ri(3,12),n=ri(2,6);return HS('ratio.unit',[`A unit rate is the cost for just ONE ticket.`,`Share the total equally: $${r*n} ÷ ${n}.`,`Think: ${n} times what makes ${r*n}?`]),mc(`${n} tickets cost $${r*n}. What is the cost per ticket (the unit rate)?`,r,[r*n-n,r+n,r*n],'m6.4',`Unit rate = total ÷ number: $${r*n} ÷ ${n} = $${r} per ticket.`,v=>'$'+v)}
    if(t==='simp'){const g=ri(2,6),a=ri(1,5),b=ri(1,7);if(a===b)return GEN.ratio(lv);const A=a*g,B=b*g;const k=(x,y)=>{let p=x,q=y;while(q){[p,q]=[q,p%q]}return p};const gg=k(A,B);return HS('ratio.simp',[`Order matters: actors first, then crew. Start with ${A} : ${B}.`,`Find the biggest number that divides both ${A} and ${B}. Try 2, 3, 4, 5 and 6.`,`Divide both parts by that number. Keep the order: actors first.`]),mc(`The play has ${A} actors and ${B} crew members. What is the ratio of actors to crew in simplest form?`,`${A/gg} : ${B/gg}`,[`${B/gg} : ${A/gg}`,`${A} : ${A+B}`,`${A/gg+1} : ${B/gg}`],'m6.4',`Divide both by ${gg}: ${A} ÷ ${gg} = ${A/gg} and ${B} ÷ ${gg} = ${B/gg}. Order matters: actors first.`)}
    if(t==='pct'){const p=pick([10,20,25,50,75]),n=pick([20,40,60,80,120,200]);return HS('ratio.pct',[`${p}% means ${p} out of every 100.`,p===50?`50% is one half.`:p===25?`25% is one fourth.`:p===75?`75% is three fourths: find one fourth, then take 3 of them.`:p===10?`10% is one tenth.`:`20% is one fifth.`,p===75?`${n} ÷ 4 = ${n/4}. Now multiply that by 3.`:`So divide ${n} by ${100/p}.`]),mc(`What is ${p}% of ${n}?`,n*p/100,[p,n>p?n-p:n+p,n*p/10],'m6.4',`${p}% means ${p} per 100: ${p}/100 × ${n} = ${n*p/100}.`,nf)}
    if(t==='pctof'){const n=pick([20,40,80,100,200]),p=pick([25,50,75,10]),part=n*p/100;return HS('ratio.pctof',[`Percent means part ÷ whole, written out of 100.`,`Write the fraction: ${part}/${n}.`,`Divide ${part} by ${n} to get a decimal. Then move the decimal point two places to the right.`]),mc(`${part} out of ${n} seats are sold. What percent is that?`,p,[part,100-p,p/2],'m6.4',`Part ÷ whole = ${part} ÷ ${n} = ${p/100}, which is ${p}%.`,v=>v+'%')}
    const a=ri(2,5),b=ri(3,9),k=ri(3,6);return HS('ratio.table',[`In equal ratios, both parts are multiplied by the same number.`,`${a} became ${a*k}, because ${a} × ${k} = ${a*k}.`,`Do the same to the other part: ${b} × ${k} = ?`]),mc(`Equal ratios: ${a} : ${b} = ${a*k} : ?`,b*k,[b+k,b*k+1,a*k+b],'m6.4',`${a} was multiplied by ${k} to get ${a*k}, so multiply ${b} by ${k} too: ${b*k}.`,nf)},
  area(lv){
    const t=pick(lv===1?['tri','para']:lv===2?['tri','para','tri']:['trap','tri','para']);
    const b=ri(4,16),h=ri(3,12)*2;
    const shape=k=>{const sw=200,sh=110;if(k==='tri')return`<svg width="240" height="140" viewBox="0 0 240 140"><path d="M20 120 H${20+sw} L90 ${120-sh}Z" fill="#ff7ab6" fill-opacity=".25" stroke="#ff7ab6" stroke-width="3"/><line x1="90" y1="${120-sh}" x2="90" y2="120" stroke="#ffd166" stroke-dasharray="5 4" stroke-width="2"/><text x="${20+sw/2}" y="136" fill="#eadcf5" font-size="14" text-anchor="middle">base ${b} ft</text><text x="96" y="70" fill="#ffd166" font-size="14">height ${h} ft</text></svg>`;
      if(k==='para')return`<svg width="240" height="140" viewBox="0 0 240 140"><path d="M20 120 H180 L220 20 H60Z" fill="#7bdff2" fill-opacity=".25" stroke="#7bdff2" stroke-width="3"/><line x1="60" y1="20" x2="60" y2="120" stroke="#ffd166" stroke-dasharray="5 4" stroke-width="2"/><text x="100" y="136" fill="#eadcf5" font-size="14" text-anchor="middle">base ${b} ft</text><text x="66" y="74" fill="#ffd166" font-size="14">height ${h} ft</text></svg>`;return''};
    if(t==='tri')return HS('area.tri',[`A triangle is half of a rectangle with the same base and height.`,`That rectangle would be ${b} × ${h} = ${b*h} square feet.`,`Take half of ${b*h}.`]),mc(`A triangle-shaped backdrop has a base of ${b} feet and a height of ${h} feet. What is its area?`,b*h/2,[b*h,b+h,b*h/4],'m6.8',`Triangle area = ½ × base × height = ½ × ${b} × ${h} = ${b*h/2} square feet. (It is half of a ${b} × ${h} rectangle.)`,v=>nf(v)+' sq ft',shape('tri'));
    if(t==='para')return HS('area.para',[`Slide the slanted end across and a parallelogram becomes a rectangle.`,`So area = base × height. Use the straight-up height, not the slanted side.`,`What is ${b} × ${h}?`]),mc(`A parallelogram-shaped stage platform has a base of ${b} feet and a height of ${h} feet. What is its area?`,b*h,[b*h/2,2*(b+h),b+h],'m6.8',`Parallelogram area = base × height = ${b} × ${h} = ${b*h} square feet. Use the straight-up height, not the slanted side.`,v=>nf(v)+' sq ft',shape('para'));
    const b2=b+ri(2,8);return HS('area.trap',[`Add the two bases: ${b} + ${b2} = ${b+b2}.`,`Multiply by the height: ${b+b2} × ${h} = ${(b+b2)*h}.`,`A trapezoid is half of that. Take half of ${(b+b2)*h}.`]),mc(`A trapezoid-shaped stage has bases of ${b} ft and ${b2} ft and a height of ${h} ft. What is its area?`,(b+b2)*h/2,[(b+b2)*h,b*b2*h/2,b*h],'m6.8',`Trapezoid area = ½ × (base₁ + base₂) × height = ½ × (${b} + ${b2}) × ${h} = ${(b+b2)*h/2} square feet.`,v=>nf(v)+' sq ft')},
  pDec5(){if(Math.random()<.5){let x,y;do{x=ri(101,989)/100;y=Math.floor(x)+ri(1,9)/10}while(x===y||Math.round(x*100)%10===0);const mx=Math.max(x,y),mn=Math.min(x,y);
      return HS('p.deccmp',[`Line up the decimal points.`,`Fill the empty place with a zero so both numbers have hundredths: ${x.toFixed(2)} and ${y.toFixed(2)}.`,`Compare place by place from the left: ones, then tenths, then hundredths.`]),mc(`Which is greater: ${nf(x)} or ${nf(y)}?`,nf(mx),[nf(mn),'They are equal'],'p5.3',`${x.toFixed(2)} and ${y.toFixed(2)}: compare from the left. ${nf(mx)} is greater.`)}
    const A=ri(11,95),B=ri(11,95),t=A%10+B%10;
    return HS('p.decadd',[`Write the numbers with the decimal points lined up, one under the other.`,`Add the tenths: ${A%10} + ${B%10} = ${t} tenths${t>=10?`. That is 1 whole and ${t-10} tenths, so regroup the 1`:''}.`,`Now add the ones${t>=10?', and do not forget the 1 you regrouped':''}. Keep the decimal point in line.`]),mc(`A costume needs ${nf(A/10)} yards of velvet and ${nf(B/10)} yards of satin. How many yards is that in all?`,(A+B)/10,[(A+B+10)/10,(A+B-10)/10,(A+B)/100],'p5.3',`${nf(A/10)} + ${nf(B/10)} = ${nf((A+B)/10)}.`,v=>nf(v)+(v===1?' yard':' yards'))},
  pOps5(){const t=pick(['mul','paren','mix']);
    if(t==='mul'){const a=ri(2,20),b=ri(2,9),c=ri(2,9);return HS('p.opsmul',[`Multiply before you add.`,`${b} × ${c} = ${b*c}.`,`Now add: ${a} + ${b*c} = ?`]),mc(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c],'p5.4f',`Multiply first: ${b} × ${c} = ${b*c}. Then ${a} + ${b*c} = ${a+b*c}.`,nf)}
    if(t==='paren'){const a=ri(2,12),b=ri(2,12),c=ri(2,6);return HS('p.opsparen',[`Parentheses go first.`,`${a} + ${b} = ${a+b}.`,`Now multiply: ${a+b} × ${c} = ?`]),mc(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,[a+b*c,a+b+c,a*c+b],'p5.4f',`Parentheses first: ${a} + ${b} = ${a+b}. Then ${a+b} × ${c} = ${(a+b)*c}.`,nf)}
    const a=ri(2,6),b=ri(6,14),c=ri(1,5),d=ri(2,12);return HS('p.opsmix',[`Parentheses first: ${b} − ${c} = ${b-c}.`,`Next multiply: ${a} × ${b-c} = ${a*(b-c)}.`,`Last, add: ${a*(b-c)} + ${d} = ?`]),mc(`${a} × (${b} − ${c}) + ${d} = ?`,a*(b-c)+d,[a*b-c+d,a*(b-c+d),a*(b-c)-d],'p5.4f',`${b} − ${c} = ${b-c}. Then ${a} × ${b-c} = ${a*(b-c)}. Then + ${d} = ${a*(b-c)+d}.`,nf)},
  pUnknown5(){const t=pick(['add','mul','sub']);
    if(t==='add'){const a=ri(5,40),x=ri(4,50);return HS('p.unkadd',[`The box and ${a} are two parts. ${x+a} is the whole.`,`Whole − part = the other part.`,`What is ${x+a} − ${a}?`]),mc(`What number goes in the box?  □ + ${a} = ${x+a}`,x,[x+a+a,x+1,a],'p5.4b',`${x+a} − ${a} = ${x}. Check: ${x} + ${a} = ${x+a}.`,nf)}
    if(t==='mul'){const a=ri(2,9),x=ri(3,12);return HS('p.unkmul',[`The box times ${a} makes ${a*x}.`,`Use the fact family: multiplying and dividing undo each other.`,`What is ${a*x} ÷ ${a}?`]),mc(`What number goes in the box?  □ × ${a} = ${a*x}`,x,[a*x-a,x+1,a*x*a],'p5.4b',`${a*x} ÷ ${a} = ${x}. Check: ${x} × ${a} = ${a*x}.`,nf)}
    const x=ri(4,30),a=ri(5,40);return HS('p.unksub',[`${x+a} is the whole. The box is the part taken away, and ${a} is the part left.`,`Whole − part left = part taken away.`,`What is ${x+a} − ${a}?`]),mc(`What number goes in the box?  ${x+a} − □ = ${a}`,x,[x+a+a,a,x+2],'p5.4b',`${x+a} − ${a} = ${x}. Check: ${x+a} − ${x} = ${a}.`,nf)},
  pEquiv5(){const P=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[1,6],[5,6]],[n,d]=pick(P),k=ri(2,5);
    if(Math.random()<.5)return HS('p.equp',[`Equal fractions name the same amount with different-size pieces.`,`The bottom went from ${d} to ${d*k}, because ${d} × ${k} = ${d*k}.`,`Do the same to the top: ${n} × ${k} = ?`]),mc(`${n}/${d} = ?/${d*k}`,n*k,[n+k,n*k+1,d*k-n*k===n*k?n*k+2:d*k-n*k],'p4.3',`Multiply the top and the bottom by ${k}: ${n*k}/${d*k}.`,v=>v+'/'+(d*k));
    return HS('p.eqdown',[`Simplest form: no number bigger than 1 divides both the top and the bottom.`,`Find the biggest number that divides both ${n*k} and ${d*k}. List what divides each one.`,`Divide the top and the bottom by that number.`]),mc(`What is ${n*k}/${d*k} in simplest form?`,`${n}/${d}`,[`${d}/${n}`,`${n*k}/${d}`,`${n+1}/${d+1}`],'p4.3',`Divide both by ${k}: ${n*k} ÷ ${k} = ${n} and ${d*k} ÷ ${k} = ${d}.`)},
  pPattern5(){const t=pick(['mul','add','which']),a=ri(2,9);
    if(t==='mul'){const x=ri(3,12);return HS('p.patmul',[`The rule y = ${a}x means: multiply x by ${a} to get y.`,`Put ${x} in for x.`,`What is ${a} × ${x}?`]),mc(`A ticket pattern follows the rule y = ${a}x. What is y when x = ${x}?`,a*x,[a+x,a*x+a,a*x-1],'p5.4c',`y = ${a} × ${x} = ${a*x}.`,v=>'y = '+nf(v))}
    if(t==='add'){const x=ri(3,20);return HS('p.patadd',[`The rule y = x + ${a} means: add ${a} to x to get y.`,`Put ${x} in for x.`,`What is ${x} + ${a}?`]),mc(`A seat pattern follows the rule y = x + ${a}. What is y when x = ${x}?`,x+a,[a*x,x+a+1,x-a>0?x-a:x+a+2],'p5.4c',`y = ${x} + ${a} = ${x+a}.`,v=>'y = '+nf(v))}
    const mul=Math.random()<.5,ys=[1,2,3,4].map(x=>mul?a*x:x+a);
    return HS('p.patwhich',[`Test each rule with the first pair: x = 1 and y = ${ys[0]}.`,`Then test it with the second pair: x = 2 and y = ${ys[1]}. The rule has to work for every pair.`,`If y grows by the same amount each time AND x = 1 gives that amount, it is a multiplying rule. If y is always the same amount more than x, it is an adding rule.`]),mc(`Which rule fits this table?  x: 1, 2, 3, 4   y: ${ys.join(', ')}`,mul?`y = ${a}x`:`y = x + ${a}`,[mul?`y = x + ${a}`:`y = ${a}x`,mul?`y = x + ${a-1}`:`y = ${a+1}x`,mul?`y = ${a+1}x`:`y = x + ${a+1}`],'p5.4c',mul?`Every y is ${a} times its x: ${a} × 1, ${a} × 2, ${a} × 3, ${a} × 4.`:`Every y is ${a} more than its x.`)},
  pRect5(){const l=ri(4,15),w=ri(3,9),t=pick(['area','perim','side']);
    if(t==='area')return HS('p.rarea',[`Area is the space inside. Picture the stage covered in 1-foot squares.`,`There are ${w} rows with ${l} squares in each row.`,`Area = length × width. What is ${l} × ${w}?`]),mc(`A rectangular stage is ${l} feet long and ${w} feet wide. What is its area?`,l*w,[2*(l+w),l+w,l*w+l],'p5.4h',`Area = ${l} × ${w} = ${l*w} square feet.`,v=>nf(v)+' sq ft');
    if(t==='perim')return HS('p.rperim',[`Perimeter is the distance all the way around.`,`The four sides are ${l}, ${w}, ${l} and ${w} feet.`,`${l} + ${w} = ${l+w}, and there are two of those.`]),mc(`A rectangular stage is ${l} feet long and ${w} feet wide. How much trim goes all the way around it?`,2*(l+w),[l*w,l+w,2*l+w],'p5.4h',`${l} + ${w} + ${l} + ${w} = ${2*(l+w)} feet.`,v=>nf(v)+' ft');
    return HS('p.rside',[`Area = length × width, so ${l*w} = ${l} × width.`,`Undo the multiplying with division.`,`What is ${l*w} ÷ ${l}?`]),mc(`A rectangular rug has an area of ${l*w} square feet. It is ${l} feet long. How wide is it?`,w,[l*w-l,w+1,w+2],'p5.4h',`${l*w} ÷ ${l} = ${w} feet.`,v=>nf(v)+' ft')},
  pCoord5(){let x,y;do{x=ri(1,7);y=ri(1,7)}while(x===y);const c=28,X=v=>30+v*c,Y=v=>236-v*c;let g='';
    for(let v=0;v<=8;v++)g+=`<line x1="${X(v)}" y1="${Y(0)}" x2="${X(v)}" y2="${Y(8)}" stroke="${v?'#5a3a66':'#eadcf5'}" stroke-width="${v?1:2.5}"/><line x1="${X(0)}" y1="${Y(v)}" x2="${X(8)}" y2="${Y(v)}" stroke="${v?'#5a3a66':'#eadcf5'}" stroke-width="${v?1:2.5}"/><text x="${X(v)}" y="${Y(0)+16}" fill="#eadcf5" font-size="12" text-anchor="middle">${v}</text>${v?`<text x="${X(0)-8}" y="${Y(v)+4}" fill="#eadcf5" font-size="12" text-anchor="end">${v}</text>`:''}`;
    const art=`<svg width="270" height="262" viewBox="0 0 270 262" role="img" aria-label="A grid with one point">${g}<text x="${X(8)+2}" y="${Y(0)-6}" fill="#eadcf5" font-size="13" font-weight="800" text-anchor="end">x</text><text x="${X(0)+8}" y="${Y(8)+2}" fill="#eadcf5" font-size="13" font-weight="800">y</text><circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#ffd166" stroke="#2a1030" stroke-width="2"/></svg>`;
    return HS('p.coord',[`An ordered pair is (x, y): how far ACROSS first, then how far UP.`,`Start at 0 and count across to the point's line.`,`Then count up to the point. Write across first, up second.`]),mc('The spotlight marks one spot on the stage grid. Which ordered pair names it?',`(${x}, ${y})`,[`(${y}, ${x})`,`(${x+1}, ${y})`,`(${x}, ${y+1})`],'p5.8',`Go across ${x}, then up ${y}: (${x}, ${y}). Across always comes first.`,null,art)}
,
  pFracMD5(){const t=pick(['mul','divw','divu']);
    if(t==='mul'){const d=pick([3,4,5,6,8]),n=ri(2,d-1),k=ri(2,6),a=d*k;
      return HS('p.fmul',[`${a} × ${n}/${d} means ${n}/${d} of ${a}.`,`First split ${a} into ${d} equal groups. How many are in one group?`,`You need ${n} of those groups. Multiply the size of one group by ${n}.`]),mc(`The costume shop has ${a} yards of ribbon. The show uses ${n}/${d} of it. How many yards is that? (${a} × ${n}/${d})`,k*n,[k,a*n,k+n,a-n,k*n+k],'p5.3f',`${a} ÷ ${d} = ${k} in each group, and ${n} groups is ${n} × ${k} = ${k*n} yards.`,fmt)}
    if(t==='divw'){const d=pick([2,3,4,5]),w=ri(2,5);
      return HS('p.fdivw',[`Picture 1/${d} of a pizza. You are cutting that piece into ${w} equal parts.`,`If every 1/${d} piece of the whole pizza were cut that way, how many small parts would the whole pizza have?`,`One small part is 1 over that number.`]),mc(`1/${d} of a pizza is shared equally by ${w} stagehands. What fraction of the whole pizza does each one get? (1/${d} ÷ ${w})`,`1/${d*w}`,[`${w}/${d}`,`1/${d+w}`,`${d*w}`,`${d}/${w}`,`1/${d*w+1}`],'p5.3f',`Cutting each 1/${d} into ${w} parts makes ${d} × ${w} = ${d*w} parts in the whole, so each part is 1/${d*w}.`)}
    const d=pick([2,3,4,5]),w=ri(2,9);
    return HS('p.fdivu',[`${w} ÷ 1/${d} asks: how many 1/${d} pieces fit in ${w} wholes?`,`One whole has ${d} pieces of size 1/${d}.`,`So ${w} wholes have ${w} groups of ${d} pieces. Multiply to count them.`]),mc(`A banner needs 1/${d} yard of fabric. How many banners can you cut from ${w} yards? (${w} ÷ 1/${d})`,`${w*d}`,[`${w}/${d}`,`${w+d}`,`1/${w*d}`,`${d}`,`${w*d+d}`],'p5.3f',`Each yard makes ${d} banners, so ${w} yards make ${w} × ${d} = ${w*d}.`)},
};
Object.keys(GEN).forEach(g=>{const f=GEN[g];GEN[g]=lv=>{const q=f.call(GEN,lv||1);q.g=q.g||g;q.lv=lv||1;return q}});
return GEN})()};
})();