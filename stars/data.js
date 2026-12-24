
// Meteor showers: the evening date the peak night STARTS (Houston). strength = how much it adds to a night's score.
window.SHOWERS = [
  {y:2026,m:12,d:13,name:'Geminids',strength:6,rate:'up to about 1 a minute under dark skies; 20 to 40 an hour from a Houston backyard',
   note:'Peak is the night of Sun Dec 13 into Mon Dec 14. The thin moon sets about 9:30 PM, so the sky stays dark. Meteors pick up after 9 PM and get busiest after midnight. They come from the rocky asteroid 3200 Phaethon.'},
  {y:2026,m:12,d:21,name:'Ursids',strength:1,rate:'about 5 to 10 an hour',
   note:'A small shower near the Little Dipper. A big bright moon washes most of them out this year.'},
  {y:2027,m:1,d:3,name:'Quadrantids',strength:2,rate:'can reach 1 a minute for a few hours, best before dawn',
   note:'Short, sharp peak on the night of Jan 3 into Jan 4. Best from about 3 AM to dawn, so it is an early-alarm adventure, not an evening one.'},
  {y:2027,m:4,d:22,name:'Lyrids',strength:2,rate:'about 10 to 20 an hour',note:'Spring shower, best after midnight.'}
];

// Targets: each one is a Star Patrol patch Captain can earn.
// body = computed by the engine; ra/dec = fixed object. lvl: 1 easy, 2 medium, 3 stretch.
// eye: which eyepiece. needsDark: faint, needs a moon-free sky.
window.TARGETS = [
  {id:'moon', photo:'img/moon.jpg', credit:'NASA/Kim Shiflett', cap:'Full Moon over Kennedy Space Center', name:'The Moon', body:'Moon', lvl:1, icon:'moon', minAlt:10,
   eye:'Start with your lowest power (biggest mm number). Then try a higher one on the craters along the line between light and dark.',
   see:'Craters, mountains and flat gray "seas" of old lava. The best detail is along the edge where light meets dark, because shadows are long there.',
   tip:'A full moon looks flat and very bright. A half moon is the best night for craters.',
   fact:'The Moon is about 239,000 miles away. Twelve astronauts have walked on it.',
   ask:'Can you find a crater with a mountain peak in the middle?'},
  {id:'craters', photo:'img/craters.jpg', credit:'NASA Goddard', cap:'First-quarter Moon: the craters show best along the edge', name:'Crater line', body:'Moon', lvl:2, icon:'crater', minAlt:15, phase:[0.18,0.85],
   eye:'Use the medium eyepiece (around 10 mm) once the Moon is centered.',
   see:'Shadows inside craters along the light-and-dark edge. Watch for a few minutes: shadows shift as the Sun rises on the Moon.',
   tip:'Only counts on a crescent, half or gibbous moon, when the edge line shows.',
   fact:'Sunrise on the Moon moves about 10 miles an hour along that edge line.',
   ask:'Draw the crater you liked best.'},
  {id:'saturn', photo:'img/saturn.jpg', credit:'NASA, ESA, E. Karkoschka (Hubble)', cap:'Hubble photo; in 2026 the rings look much thinner than this', name:'Saturn and its rings', body:'Saturn', lvl:1, icon:'saturn',
   eye:'Find it with the lowest power, then step up to about 10 mm. The rings show as a thin line or "ears" this year.',
   see:'A small, pale-gold ball with a ring sticking out on both sides. The rings are only tipped a little toward us in 2026, so they look thin, like a line or a narrow oval through the planet.',
   tip:'It is the steady, creamy "star" high in the south-southwest after dark. Planets don’t twinkle much.',
   fact:'You could fit about 760 Earths inside Saturn. Its rings are mostly ice.',
   ask:'Do the rings look like a line, a tilted ring, or ears?'},
  {id:'titan', photo:'img/titan.jpg', credit:'NASA/JPL/Space Science Institute (Cassini)', cap:'Cassini close-up: Titan\'s orange haze beside Saturn', name:'Titan, Saturn’s big moon', body:'Saturn', lvl:2, icon:'titan',
   eye:'Same view as Saturn at about 10 mm. Look a little way off to one side.',
   see:'A tiny star sitting near Saturn, up to about 4 ring-widths away. Look again the next night and it will have moved.',
   tip:'If you see a faint dot in line with the rings, that is probably Titan.',
   fact:'Titan is bigger than the planet Mercury and has lakes of liquid methane.',
   ask:'Which side of Saturn is Titan on tonight?'},
  {id:'jupiter', photo:'img/jupiter.jpg', credit:'NASA/JPL/DLR (Galileo)', cap:'Jupiter\'s Great Red Spot and its 4 big moons, not to scale', name:'Jupiter and 4 moons', body:'Jupiter', lvl:1, icon:'jupiter', minAlt:15,
   eye:'Lowest power first. The 4 big moons show even at 20 to 25 mm.',
   see:'A bright white disk with up to 4 tiny stars in a straight line beside it. Those are its moons Io, Europa, Ganymede and Callisto.',
   tip:'It rises in the east around 10 PM in mid-December and earlier each week, about 8 PM by mid-January. Go out late or wait for January.',
   fact:'Galileo found these 4 moons in 1610 with a telescope weaker than yours.',
   ask:'How many moons can you count? Draw where they are.'},
  {id:'bands', photo:'img/bands.jpg', credit:'NASA/JPL/Space Science Institute (Cassini)', cap:'The stripes and the Great Red Spot up close', name:'Jupiter’s cloud stripes', body:'Jupiter', lvl:3, icon:'bands', minAlt:25,
   eye:'Use the medium eyepiece (about 10 mm) when Jupiter is high and the air is steady.',
   see:'Two darker stripes across the planet. Those are cloud belts bigger than Earth.',
   tip:'Wait for Jupiter to climb high. Low planets look shimmery.',
   fact:'Jupiter’s Great Red Spot is a storm wider than Earth that has spun for hundreds of years. Storm HQ fans: that is the biggest storm we know of.',
   ask:'Can you see 1 stripe or 2?'},
  {id:'pleiades', photo:'img/pleiades.jpg', credit:'NASA/JPL/Space Science Institute (Cassini)', cap:'The Pleiades star cluster', name:'The Pleiades', ra:3.79, dec:24.1, lvl:1, icon:'cluster',
   eye:'Lowest power only. It is bigger than the view at high power.',
   see:'A tiny dipper-shaped bunch of blue-white stars. Eyes see about 6; the telescope shows dozens.',
   tip:'Look high in the east after dark, above and to the right of orange Aldebaran.',
   fact:'These stars were born together about 100 million years ago, while dinosaurs still walked the Earth.',
   ask:'How many stars can you count with just your eyes?'},
  {id:'orion', photo:'img/orion.jpg', credit:'NASA/JPL-Caltech/STScI (Hubble + Spitzer)', cap:'Space-telescope colors, partly infrared light our eyes can\'t see', name:'Orion Nebula', ra:5.59, dec:-5.39, lvl:2, icon:'nebula', needsDark:true,
   eye:'Lowest power. Let your eyes adjust for 10 minutes first.',
   see:'A soft gray, glowing cloud around a few small stars. It is a place where new stars are being born.',
   tip:'Find Orion’s 3 belt stars in a row. Below them hangs the "sword". The fuzzy middle of the sword is the nebula.',
   fact:'The light you see left the nebula about 1,300 years ago.',
   ask:'Does it look more like a bird, a bat or a cloud?'},
  {id:'belt', name:'Orion’s Belt (no telescope)', ra:5.6, dec:-1.2, lvl:1, icon:'belt', eyesOnly:true,
   eye:'No telescope needed: eyes only.',
   see:'Three bright stars in a straight row. Orion the hunter stands around them, with orange Betelgeuse at one shoulder and blue Rigel at one knee.',
   tip:'Look east or southeast after 8 PM in December, high in the south by January.',
   fact:'Betelgeuse is so big that if it sat where our Sun is, it would swallow Mars.',
   ask:'Which star looks orange and which looks blue?'},
  {id:'sirius', name:'Sirius, the brightest star', ra:6.75, dec:-16.72, lvl:1, icon:'star', minAlt:10,
   eye:'Any eyepiece. It will flash colors when it is low, which is the air, not the star.',
   see:'A blazing white star that twinkles red, blue and green when it is low in the southeast.',
   tip:'Follow Orion’s belt down and to the left. The super-bright star is Sirius.',
   fact:'Sirius is 8.6 light-years away. The light you see left it about when you were born.',
   ask:'What colors did you see it flash?'},
  {id:'andromeda', photo:'img/andromeda.jpg', credit:'NASA/JPL-Caltech (GALEX)', cap:'Space-telescope view; through a backyard scope it is a soft gray smudge', name:'Andromeda Galaxy', ra:0.71, dec:41.27, lvl:3, icon:'galaxy', needsDark:true, minAlt:30,
   eye:'Lowest power. It is big and faint.',
   see:'A faint, long smudge of light. It is a whole galaxy of about a trillion stars.',
   tip:'Hard from the city. Try on a dark-sky night, high in the northwest after dark.',
   yardTip:'Your south-facing yard may need you to step out from the house.',
   fact:'It is about 2.5 million light-years away, the farthest thing you can see with your own eyes.',
   ask:'Can you see it better by looking a little to the side of it?'},
  {id:'meteor', photo:'img/meteor.jpg', credit:'NASA/Bill Ingalls', cap:'A Perseid shooting star over the trees', name:'A shooting star', lvl:1, icon:'meteor', eyesOnly:true, anyTime:true,
   eye:'No telescope. Lie back on a blanket or lawn chair and look up.',
   see:'A quick streak of light. It is a tiny bit of space rock burning up 50 miles above us.',
   tip:'Best on the Geminid night, Dec 13 into Dec 14. Give it 20 minutes, since your eyes need time.',
   fact:'In March 2026 a meteorite crashed into a house in Spring, Texas, not far from Houston. Most shooting stars are smaller than a grain of sand.',
   ask:'How many did you count? Was any of them colorful?'}
];

// Bright stars for the sky drawing: name, RA h, Dec deg, magnitude
window.STARS = [
  ['Sirius',6.752,-16.716,-1.46],['Canopus',6.399,-52.696,-0.74],['Arcturus',14.261,19.182,-0.05],['Vega',18.616,38.784,0.03],
  ['Capella',5.278,45.998,0.08],['Rigel',5.242,-8.202,0.13],['Procyon',7.655,5.225,0.34],['Betelgeuse',5.919,7.407,0.5],
  ['Achernar',1.629,-57.237,0.46],['Altair',19.846,8.868,0.77],['Aldebaran',4.599,16.509,0.85],['Spica',13.42,-11.16,1.0],
  ['Pollux',7.755,28.026,1.14],['Fomalhaut',22.961,-29.622,1.16],['Deneb',20.69,45.28,1.25],['Regulus',10.139,11.967,1.35],
  ['Adhara',6.977,-28.97,1.5],['Castor',7.577,31.888,1.58],['Bellatrix',5.419,6.35,1.64],['Elnath',5.438,28.607,1.65],
  ['Alnilam',5.604,-1.202,1.69],['Alnitak',5.679,-1.943,1.77],['Mintaka',5.533,-0.299,2.23],['Saiph',5.796,-9.67,2.06],
  ['Mirfak',3.405,49.86,1.8],['Wezen',7.14,-26.39,1.83],['Alpheratz',0.14,29.09,2.06],['Hamal',2.12,23.46,2.0],
  ['Diphda',0.727,-17.99,2.04],['Mirach',1.162,35.62,2.05],['Menkalinan',5.99,44.95,1.9],['Alhena',6.63,16.4,1.9],
  ['Algol',3.136,40.956,2.1],['Scheat',23.063,28.08,2.4],['Markab',23.079,15.205,2.5],['Algenib',0.22,15.18,2.8],
  ['Polaris',2.53,89.26,2.0],
  ['Dubhe',11.062,61.75,1.8],['Merak',11.031,56.38,2.4],['Phecda',11.897,53.69,2.4],['Megrez',12.257,57.03,3.3],['Alioth',12.9,55.96,1.8],['Mizar',13.399,54.93,2.2],['Alkaid',13.792,49.31,1.9],
  ['Schedar',0.675,56.54,2.2],['Caph',0.153,59.15,2.3],['Navi',0.945,60.72,2.2],['Ruchbah',1.43,60.24,2.7],['Segin',1.907,63.67,3.4],
  ['Kochab',14.845,74.16,2.1],['Pherkad',15.345,71.83,3.0],['Menkar',3.038,4.09,2.5],['Mirzam',6.378,-17.96,2.0],['Aludra',7.401,-29.3,2.4]
];
window.LINES = [ // constellation stick figures by star name
  ['Betelgeuse','Bellatrix'],['Bellatrix','Mintaka'],['Betelgeuse','Alnitak'],['Mintaka','Alnilam'],['Alnilam','Alnitak'],
  ['Alnitak','Saiph'],['Mintaka','Rigel'],['Castor','Pollux'],['Aldebaran','Elnath'],['Sirius','Mirzam'],['Sirius','Adhara'],
  ['Adhara','Wezen'],['Wezen','Aludra'],['Alpheratz','Scheat'],['Scheat','Markab'],['Markab','Algenib'],['Algenib','Alpheratz'],
  ['Alpheratz','Mirach'],['Capella','Menkalinan'],['Capella','Elnath'],
  ['Dubhe','Merak'],['Merak','Phecda'],['Phecda','Megrez'],['Megrez','Dubhe'],['Megrez','Alioth'],['Alioth','Mizar'],['Mizar','Alkaid'],
  ['Caph','Schedar'],['Schedar','Navi'],['Navi','Ruchbah'],['Ruchbah','Segin']
];
window.CONST_LABELS = [['Big Dipper',12.2,62],['Cassiopeia',1.0,66],['Orion',5.6,-12],['Gemini',7.1,24],['Taurus',4.7,20],['Great Square',23.6,22],['Big Dog',6.9,-22]];

// Setup checklist (in order)
window.CHECKLIST = [
  {t:'Check the clouds this afternoon', d:'Clear or mostly clear is a go. Thin high clouds wash out faint things but the Moon and Saturn still work.'},
  {t:'Set the telescope outside 30 minutes early', d:'A warm telescope makes stars look wobbly. Let it cool to the outside air while you eat dinner.'},
  {t:'Line up the finder in daylight once', d:'Point the telescope at a far treetop or roof peak with the low-power eyepiece, then turn the finder’s little screws until its crosshair or red dot is on the same spot. Do this once and it stays mostly right.'},
  {t:'Put the lowest-power eyepiece in', d:'The eyepiece with the biggest mm number (20 or 25 mm). It shows the widest view, so things are easier to find.'},
  {t:'Turn off porch and yard lights', d:'And ask the house to keep blinds down on the back side.'},
  {t:'Keep this app on red light, phone brightness low', d:'Red light keeps your night vision. White light resets it, and it takes about 20 minutes to come back.'},
  {t:'Dress warm, bring a chair and a blanket', d:'Standing still at night feels colder than you expect. A step stool helps a kid reach the eyepiece.'},
  {t:'Start with the easy one', d:'The Moon if it is up, otherwise Saturn. Then work down the list.'},
  {t:'Never point at the Sun', d:'Not even for a second, and not through the finder. It can blind you instantly.'}
];

// Telescope: a typical small "675x"/"670x" box scope. Defaults; Dad can change them in the app.
window.SCOPE_DEFAULT = {focal:700, aperture:70, eyepieces:[25,20,10,4], barlow:3};

// Where to go: darker skies near Houston. Bortle scale (1 darkest, 9 city) from Texas Parks & Wildlife (checked Dec 2026).
// Drive times are rough, from Houston.
window.HOME = {name:'Your backyard', bortle:7, note:'Suburban Houston sky: about 7 on the 1-to-9 Bortle darkness scale (9 is downtown).'};
window.PLACES = [
  {id:'sfa', name:'Stephen F. Austin State Park', town:'San Felipe', lat:29.81, lon:-96.11, drive:'about 30 min west on I-10', bortle:5,
   note:'The closest noticeably darker sky. Day-use areas close in the evening, so check park hours or book a campsite to stay after dark. Park entry fee; reserve online.',
   url:'https://tpwd.texas.gov/state-parks/stephen-f-austin'},
  {id:'george', name:'George Observatory, Brazos Bend State Park', town:'Needville', lat:29.38, lon:-95.59, drive:'about 50 min south', bortle:5,
   note:'Saturday Stargazing with big telescopes and astronomers (timed entry 7, 8 or 9 PM). Buy tickets ahead, they are not sold at the door and slots sell out; the state park entry needs its own reservation. Bring your own scope too.',
   url:'https://www.hmns.org/george-observatory/', saturday:true},
  {id:'somerville', name:'Lake Somerville State Park (Birch Creek)', town:'Somerville', lat:30.31, lon:-96.63, drive:'about 1 hr 30 min northwest', bortle:4.5,
   note:'The darkest of the three. Worth it for a camping trip on a moonless weekend.',
   url:'https://tpwd.texas.gov/state-parks/lake-somerville'}
];

// Towns: used to say roughly where you are ("3 miles west of downtown Houston") and to pick a spot by hand
// when the phone can't share its location. No address lookup, so nothing extra leaves the phone.
window.TOWNS = [
  ['Downtown Houston',29.76,-95.37], ['Sugar Land',29.62,-95.63], ['The Woodlands',30.17,-95.50], ['Galveston',29.30,-94.80],
  ['Corpus Christi',27.80,-97.40], ['San Antonio',29.42,-98.49], ['Austin',30.27,-97.74], ['Waco',31.55,-97.15],
  ['Dallas',32.78,-96.80], ['Big Bend',29.27,-103.30], ['El Paso',31.76,-106.49,'America/Denver'],
  ['New Orleans',29.95,-90.07], ['Atlanta',33.75,-84.39,'America/New_York'], ['Orlando',28.54,-81.38,'America/New_York'],
  ['New York',40.71,-74.01,'America/New_York'], ['Chicago',41.88,-87.63], ['Denver',39.74,-104.99,'America/Denver'],
  ['Los Angeles',34.05,-118.24,'America/Los_Angeles']
].map(([name,lat,lon,tz]) => ({name, lat, lon, tz: tz || 'America/Chicago'}));

// Places to fly to on the sky map: [button, ra hours, dec, zoom, about] or [button, body, zoom]. Only the ones that are up are offered.
window.JUMPS = [
  ['Moon','Moon',5], ['Saturn','Saturn',5], ['Jupiter','Jupiter',5], ['Mars','Mars',5], ['Venus','Venus',5],
  ['Orion',5.58,0.5,3,'Three stars make his belt. The two brightest are Betelgeuse, his shoulder, and Rigel, his foot.'], ['Orion\u2019s Belt',5.6,-2.4,9,'Three bright stars in a row. The fuzzy sword hangs below them.'], ['Pleiades',3.783,24.1,40,'A family of young stars born together. Most people count six with just their eyes.'], ['Big Dipper',12.3,56,2.6,'Seven stars shaped like a big spoon. The two at the end of the bowl point to the North Star.'], ['Little Dipper',15.6,79,3.2,'The North Star is the tip of its handle.'],
  ['Cassiopeia',1.0,60.5,4.5,'Five stars in a W or an M, across from the Big Dipper.'], ['Taurus',4.6,19,3,'The Bull. Orange Aldebaran is his eye.'], ['Gemini',7.1,24,3,'The Twins. Castor and Pollux are their heads.'], ['Capella',5.6,40,3,'One of the brightest stars. It is really two yellow stars circling each other, with two tiny ones far off.'], ['Sirius',6.9,-22,3.2,'The brightest star in the whole night sky.'], ['Leo',10.6,17,2.6,'The Lion. His mane looks like a backward question mark.'], ['Great Square',23.6,22,2.8,'Four stars that make the body of Pegasus, the Winged Horse.']
];
// Kid names where the catalog's English name just repeats the Latin one, or names only part of the picture
window.CONST_KID = {Ori:'the Hunter', UMa:'the Great Bear (Big Dipper)', UMi:'the Little Bear (Little Dipper)', And:'the Princess', Cas:'the Queen', Cep:'the King', Per:'the Hero', Peg:'the Winged Horse', Eri:'the River', Mon:'the Unicorn', CMa:'the Big Dog', Gem:'the Twins', Her:'the Strong Man', Oph:'the Snake Holder', Aqr:'the Water Carrier'};
window.CONST_SHORT = {UMa:'Big Dipper', UMi:'Little Dipper', CMa:'Big Dog', CMi:'Little Dog'}; // labels on the map
window.PLANET_FACTS = {
  Moon:'The Moon is about 2,160 miles wide. It looks big because it is close, not because it is large.',
  Venus:'The brightest planet. Its thick clouds bounce sunlight back at us.',
  Mars:'The red one. The color is rust in its dust.',
  Jupiter:'The biggest planet. Look for up to four tiny moons in a line beside it.',
  Saturn:'The one with rings. They are mostly chunks of ice, from dust size to house size.',
  Mercury:'The smallest planet, and the closest to the Sun.'
};

// Aiming help (Setup). Plain steps, in order.
window.AIMING = [
  ['In daylight, once', [
    'Put in the 20 or 25 mm eyepiece and leave the Barlow out.',
    'Point the main telescope at something still and a few hundred yards away, like the top of a pole. Center it in the eyepiece. Never point near the Sun.',
    'Lock the telescope so it can\u2019t move. Now look through the finder without touching the tube.',
    'Turn the finder\u2019s little screws until its crosshairs sit on that same pole. Look in the main eyepiece again and repeat until both agree.'
  ]],
  ['At night', [
    'Check it on the Moon first, because a bump or a car ride can move the finder. Fix the screws if it\u2019s off.',
    'Put the crosshairs on your target. It should be in the low-power eyepiece.',
    'The eyepiece view can be flipped, so things may drift the opposite way from your push. Nudge a little, wait, then nudge again.',
    'If it slips while you look, tighten the finder and the tripod, and make the legs shorter.'
  ]]
];
