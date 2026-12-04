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
