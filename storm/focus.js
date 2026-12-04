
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
