(function(){
const V=window.HQ_VIS;if(!V||!window.HQ_LESSONS)return;
const P=(art,cap)=>({art,cap}),C=(cap)=>({cap});
const ok='#5fd17a',no='#ff6b6f',Y='#ffc83d',B='#6fa8ff',O='#ff9a4a',PK='#ff8fc1',T='#35c2b4';
const ART={
'm6.3':{
  big:P(V.numline({min:-5,max:5,step:1,marks:[{v:-3,t:'−3'},{v:3,t:'3'}],jumps:[{a:0,b:-3,t:'3 away',col:T},{a:0,b:3,t:'3 away',col:T}]}),'−3 and 3 are opposites: the same distance from zero on different sides. Both have an absolute value of 3.'),
  ways:{0:P(V.thermo([{v:-3,t:'−3°'},{v:-8,t:'−8°',col:B}]),'A thermometer is a number line standing up. −8° sits lower than −3°, so it is colder, and −8 < −3.'),
    1:P(V.tiles([['💵','+$5','money you have',ok],['🧾','−$3','money you owe',O],['🧾🧾','−$8','owe more = less money',no]]),'Positive is money in your pocket, negative is money you owe. The more you owe, the lower the number.'),
    2:C('Zero is in the middle. Everything to the left is negative and smaller; everything to the right is positive and bigger.'),
    3:P(V.numline({min:-6,max:1,step:1,marks:[{v:-5,t:'−5: smaller',col:no},{v:-1,t:'−1: bigger',col:ok}]}),'−1 is to the right of −5, so −1 is bigger, even though 5 looks like the bigger digit.')},
  ex:P(V.numline({min:-6,max:3,step:1,marks:[{v:-5,t:'1st',col:B},{v:-1,t:'2nd',col:B},{v:0,t:'3rd',col:B},{v:2,t:'4th',col:B}]}),'Put each number on the line, then read left to right: −5, −1, 0, 2.')},
'm6.7':{
  big:P(V.flow([['( )','grouping'],['x²','exponents'],['× ÷','left to right'],['+ −','left to right']]),'The reading order of math, first to last. Do everything in one box before moving to the next.'),
  ways:{0:P(V.flow([['🔧','crew: ( )'],['⭐','exponents'],['🎭','leads: × ÷'],['🎶','chorus: + −']]),'The show order: the crew sets the stage first, then the exponents, then the leads, then the chorus.'),
    1:C('Each line is the problem rewritten shorter after doing one step. The circled part is what gets done next.'),
    2:P(V.flow(['12 ÷ 3 × 2','4 × 2','8'],{sym:'='}),'÷ and × tie, so go left to right: 12 ÷ 3 first (4), then × 2. Doing × first would give 2, which is wrong.'),
    3:P(V.cols([{icon:'✅',h:'Right',col:ok,lines:['3 + 4 × 2','= 3 + 8','= 11']},{icon:'❌',h:'Trap',col:no,lines:['3 + 4 × 2','= 7 × 2','= 14']}]),'Same problem, two answers. The right one multiplies before it adds.')},
  ex:P(V.flow(['3 + 4 × (6 − 2)²','3 + 4 × 4²','3 + 4 × 16','3 + 64','67'],{sym:'='}),'Each box is the problem after one step: parentheses, then the exponent, then multiply, then add.')},
'm6.9':{
  big:P(V.flow([['⚖️','x + 5 = 12'],['➖','take 5 off BOTH sides'],['✅','x = 7']]),'Keep the balance level: whatever you do to one side, you do to the other, until x is alone.'),
  ways:{0:C('The scale is level because both sides weigh the same. Taking 5 off each side keeps it level and leaves x by itself.'),
    1:P(V.table([['+ 5','− 5'],['− 3','+ 3'],['× 4','÷ 4'],['÷ 2','× 2']],['What happened to x','Undo it with']),'Every operation has an opposite that undoes it.'),
    2:P(V.numline({min:4,max:12,step:1,ray:{v:7,dir:1,open:true},marks:[]}),'x > 7: the open circle means 7 itself is not included, and the arrow shows every number bigger than 7 works.'),
    3:P(V.scale('x','12',{tip:1,note:'took 5 off one side only'}),'Change one side only and the scale tips. That is the picture of a wrong answer.')},
  ex:P(V.groups(4,7,{label:'4 equal groups make 28, so each x = 7'}),'4x means 4 groups of x. 28 split into 4 equal groups is 7 in each: x = 7.')},
'm6.4':{
  big:P(V.cols([{icon:'🥣',h:'One batch: 2 : 3',col:Y,lines:['🥣🥣 flour','🥛🥛🥛 milk']},{icon:'🥣',h:'Double batch: 4 : 6',col:ok,lines:['🥣🥣🥣🥣 flour','🥛🥛🥛🥛🥛🥛 milk']}]),'Both parts doubled, so the recipe tastes the same. That is what keeping a ratio fair looks like.'),
  ways:{0:P(V.flow([['2 : 3','one batch'],['× 2','both parts'],['4 : 6','double batch']]),'Multiply BOTH parts by the same number and the ratio stays the same.'),
    1:C('The top row and bottom row grow together. Each column is the same ratio, just a bigger batch.'),
    2:P(V.grid(10,10,{fillN:45,s:22,top:'100 squares',side:'',under:'45 shaded = 45%',col:B}),'A hundred squares with 45 shaded. Percent means out of 100, so this picture IS 45%.'),
    3:P(V.cols([{icon:'✅',h:'Multiply both',col:ok,lines:['2 : 3 → 4 : 6','same taste']},{icon:'❌',h:'Add to both',col:no,lines:['2 : 3 → 4 : 5','a different ratio']}]),'Adding the same number changes the ratio. Multiplying both parts keeps it.')},
  ex:P(V.table([['songs','5','1','8'],['minutes','20','4','32']],null,{hi:[0]}),'A ratio table: 5 songs is 20 minutes, so 1 song is 4 minutes, and 8 songs is 8 × 4 = 32 minutes.')},
'm6.8':{
  big:P(V.tiles([['▭','rectangle','b × h'],['▱','parallelogram','b × h'],['◺','triangle','½ × b × h'],['⏢','trapezoid','½ × (b₁ + b₂) × h']]),'All four area formulas come from the rectangle. Each shape is a rectangle in disguise.'),
  ways:{0:C('The triangle cut off one end slides to the other end. The shape becomes a rectangle with the same base and height.'),
    1:P(V.halfbox({b:'b',h:'h'}),'The triangle fills exactly half of the dashed box around it. That is why its area is ½ × b × h.'),
    2:P(V.trapz({b1:4,b2:8,avg:6,h:3}),'The pink dashed line is halfway between the two bases: (4 + 8) ÷ 2 = 6. Treat it like a 6 by 3 rectangle: 18.'),
    3:P(V.heightvs(),'The green dashed line meets the base at a square corner: that is the height. The red slanted side is NOT the height.')},
  ex:P(V.halfbox({b:'10 cm',h:'6 cm',note:'box: 10 × 6 = 60 · triangle: half = 30 sq cm'}),'The box around the triangle is 10 × 6 = 60 square cm. The triangle is half of it: 30 square cm.')},
'm6.11':{
  big:P(V.plane([{x:2,y:4,t:'(2, 4)',walk:true}]),'The dashed path: start at zero, walk across 2, then climb up 4. Across first, then up or down.'),
  ways:{0:P(V.plane([{x:3,y:-2,t:'(3, −2)',walk:true,col:T}]),'(3, −2): walk right 3 along the hallway, then go down 2 stairs because the 2 is negative.'),
    1:C('The axes cut the plane into four quadrants. The signs of x and y tell you which one a point is in.'),
    2:P(V.numline({min:0,max:12,step:1,every:2,marks:[{v:4,t:'4'},{v:7,t:'7',col:ok},{v:10,t:'10'}],jumps:[{a:4,b:10,t:'range = 6',col:PK}]}),'The data 4, 7, 10 on a line. 7 is the middle (median) and the fair share (mean). The spread from 4 to 10 is the range: 6.'),
    3:P(V.plane([{x:2,y:4,t:'(2, 4)',col:ok},{x:4,y:2,t:'(4, 2)',col:no}]),'Swap the numbers and you land somewhere else. (2, 4) and (4, 2) are different points.')},
  ex:P(V.bars([['4',4],['7',7],['10',10],['mean',7,ok]]),'4 + 7 + 10 = 21. Shared fairly among 3 numbers, each gets 7: the green bar is the mean.')},
'e6.2':{
  big:P(V.tiles([['📖','definition','the sentence explains it'],['📋','example','such as...'],['🔁','synonym','another word for it'],['↔️','opposite','unlike, but'],['🧩','word parts','prefix + root + suffix']]),'Five ways to crack a word you don\'t know. Clues around the word, and parts inside it.'),
  ways:{0:P(V.flow([['⬅️','sentence before'],['❓','the new word'],['➡️','sentence after']]),'Read around the word. The clue is usually right next to it.'),
    1:C('The word broken into its parts. Each part has a meaning, and together they make the whole word\'s meaning.'),
    2:P(V.flow([['❓','reticent'],['🔄','swap in "quiet"'],['✅','still makes sense']]),'Put your guess in the word\'s place. If the sentence still works, you are probably right.'),
    3:P(V.cols([{icon:'❌',h:'Looks like...',col:no,lines:['"reticent sounds like recent"']},{icon:'✅',h:'Read the clues',col:ok,lines:['"barely saying a word"']}]),'Don\'t guess from how a word looks. The clue in the sentence is what tells you.')},
  ex:P(V.flow([['🗣️','usually talkative'],['🤐','barely saying a word'],['💡','reticent = quiet, holding back']]),'"Usually" sets up an opposite: she normally talks a lot, but this time she barely spoke.')},
'e6.6':{
  big:P(V.flow([['📄','a clue in the text'],['🧠','what I already know'],['💡','inference'],['👆','point to the proof']],{syms:['+','=','then']}),'The inference recipe, plus the last step that makes it count: pointing to the sentence.'),
  ways:{0:C('A text clue plus what you know about people adds up to the inference.'),
    1:P(V.flow([['📄','find the proof sentence'],['👆','point to it'],['✅','then choose']]),'Proof comes first. If you can\'t point to it, don\'t pick it.'),
    2:P(V.tiles([['❌','true-sounding','but not in the text',no],['❌','"always" / "never"','too extreme',no],['✅','backed by a sentence','',ok]]),'Two kinds of answers to cross out, and the kind to keep.'),
    3:P(V.bars([['Choice A',1,B,'1 clue'],['Choice B',3,ok,'3 clues'],['Choice C',0.05,no,'0 clues']]),'Count the proof for each answer. The one that feels right but has zero clues is the trap.')},
  ex:P(V.flow([['🕐','checks the clock again'],['🦶','taps her foot'],['🧠','people do that while waiting'],['😤','impatient']]),'Two clues plus what you know about people point to impatient.')},
'e6.7':{
  big:P(V.tiles([['🏔️','Plot','what happens'],['🧑','Character','changes because of the conflict'],['💡','Theme','what it teaches about life']]),'The three parts of every story this lesson looks at.'),
  ways:{0:C('The plot climbs a mountain: things build up to the climax at the top, then settle down to the resolution.'),
    1:P(V.cols([{icon:'❌',h:'A topic word',col:no,lines:['"friendship"']},{icon:'✅',h:'A theme sentence',col:ok,lines:['"True friends tell you the truth even when it hurts."']}]),'A theme is a full sentence about life. One word is only the topic.'),
    2:P(V.flow([['😰','start: hides her stage fright'],['💥','freezes at the show'],['🤝','asks for help'],['🌟','end: stronger']]),'How the character changes from start to end. What she learned is the theme.'),
    3:P(V.tiles([['❌','topic word','"courage"',no],['❌','plot summary','"she froze, then practiced"',no],['✅','life lesson sentence','"asking for help makes you stronger"',ok]]),'Only the green one is a theme.')},
  ex:P(V.cols([{icon:'🏔️',h:'What happened (plot)',col:B,lines:['hides stage fright','freezes at the show','admits it, friend helps']},{icon:'💡',h:'What it teaches (theme)',col:ok,lines:['asking for help makes you stronger']}]),'Left: the plot. Right: the life lesson the plot teaches.')},
'e6.8d':{
  big:P(V.hub(['🐝','bee loss is serious'],[['📉','bees are disappearing'],['🔍','the reasons why'],['👩‍🌾','farmers are helping']]),'The central idea in the middle; every detail around it supports it.'),
  ways:{0:P(V.flow([['📰','the whole article'],['✏️','write a one-sentence headline'],['🎯','that is the central idea']]),'Shrink the whole article into one headline sentence.'),
    1:C('Each signal word points to a kind of structure.'),
    2:P(V.pillars('Central idea',['detail|1','detail|2','detail|3']),'Each paragraph is a pillar holding up the roof. The roof is the central idea.'),
    3:P(V.cols([{icon:'✅',h:'Central idea',col:ok,lines:['covers the WHOLE article']},{icon:'❌',h:'One cool detail',col:no,lines:['covers one paragraph']}]),'If it only fits one paragraph, it is a detail.')},
  ex:P(V.flow([['🐝','why bees disappear (problem)'],['👩‍🌾','what farmers do (solution)'],['🎯','central idea: bee loss is serious, and people are fixing it']]),'The article\'s two halves together make the central idea. The structure is problem and solution.')},
'e6.8e':{
  big:P(V.flow([['📣','claim'],['📊','evidence'],['🙋','counterargument'],['🛡️','rebuttal']]),'The four parts of an argument, in the order they usually appear.'),
  ways:{0:C('Each part of a courtroom matches a part of an argument.'),
    1:P(V.stack([['Claim: what I think','#ffc83d'],['Evidence: why (facts, studies)','#5fd17a'],['Counterargument: the other side','#ff8fc1'],['Rebuttal: why I still win','#6fa8ff']]),'Four highlighter colors, one for each part. A strong argument shows all of them.'),
    2:P(V.cols([{icon:'✅',h:'Evidence (checkable)',col:ok,lines:['numbers','studies','expert quotes']},{icon:'❌',h:'Not evidence',col:no,lines:['"everyone knows"','"it\'s obvious"']}]),'Evidence is something you could check.'),
    3:P(V.cols([{icon:'📣',h:'Claim',col:Y,lines:['the writer\'s side']},{icon:'🙋',h:'Counterargument',col:PK,lines:['the OTHER side','often starts "Some say..."']}]),'Both are opinions. The question is whose side each one is on.')},
  ex:P(V.stack([['Schools should start later.','#ffc83d','claim'],['Teens who sleep 8+ hours score higher.','#5fd17a','evidence'],['Some say buses cost more,','#ff8fc1','counter'],['but districts saved on absences.','#6fa8ff','rebuttal']]),'The paragraph color-coded. The blue part answers the pink part: that is the rebuttal.')},
'e6.12':{
  big:P(V.flow([['🎯','answer the question'],['📌','evidence 1'],['📌','evidence 2'],['💬','explain how they prove it']]),'An ECR in order. The explanation at the end is where most of the points are.'),
  ways:{0:C('The sandwich: your claim is the top bread, the evidence is the filling, the explanation is the bottom bread.'),
    1:P(V.tiles([['1️⃣','"In the text, ..."'],['2️⃣','"For example, the author writes ..."'],['3️⃣','"This shows that ..."'],['4️⃣','"Also, ..."']]),'Sentence starters in the order you\'d use them.'),
    2:P(V.flow([['❓','How does the character change?'],['🔁','"The character changes from ... to ..."']]),'Reuse the question\'s own words in your first sentence.'),
    3:P(V.cols([{icon:'❌',h:'Quote alone',col:no,lines:['"She whispered."','(and nothing else)']},{icon:'✅',h:'Quote + explain',col:ok,lines:['"She whispered."','This shows she was afraid.']}]),'A quote with no explanation loses points. Always say what it shows.')},
  ex:P(V.stack([['Claim: she changes from scared to brave','#ffc83d'],['Evidence 1: she whispers','#5fd17a'],['Evidence 2: she steps forward','#5fd17a'],['Explain: whispering shows fear; stepping forward shows courage','#6fa8ff']]),'The answer built as a sandwich, top to bottom.')},
'ss.geo':{
  big:P(V.tiles([['↔️','latitude','north or south of the Equator'],['↕️','longitude','east or west of the Prime Meridian'],['📍','together','an exact address: 30°N, 95°W']]),'Two numbers make one address for any place on Earth.'),
  ways:{0:C('The latitude lines are like ladder rungs: they go side to side, and you climb north or south.'),
    1:P(V.globe({only:'lon'}),'Longitude lines run from pole to pole and all meet at the poles.'),
    2:P(V.globe(),'The yellow line is the Equator (0° latitude). The orange line is the Prime Meridian (0° longitude).'),
    3:P(V.flow([['1️⃣','latitude first: 30°N'],['2️⃣','longitude second: 95°W']]),'Always read latitude first, then longitude.')},
  ex:P(V.cols([{icon:'⬆️',h:'30°N',col:Y,lines:['north of the Equator','Northern Hemisphere']},{icon:'⬅️',h:'95°W',col:O,lines:['west of the Prime Meridian','Western Hemisphere']}]),'Each half of Houston\'s address tells you one hemisphere.')},
'ss.econ':{
  big:P(V.tiles([['🏭','What to make?'],['🛠️','How to make it?'],['🎁','Who gets it?']]),'The three questions every society answers. Who answers them decides the economic system.'),
  ways:{0:C('Each system matches who makes the decisions.'),
    1:P(V.cols([{icon:'🍋',h:'Market',col:ok,lines:['you choose the price','customers choose to buy']},{icon:'🏛️',h:'Command',col:no,lines:['the government sets the price']}]),'The same lemonade stand in two systems.'),
    2:P(V.numline({min:0,max:10,step:10,label:v=>v?'market':'command',marks:[{v:1.5,t:'North Korea',col:no},{v:7.5,t:'U.S. and Canada',col:ok}]}),'A line from command to market. Almost every country sits somewhere in between: mixed.'),
    3:P(V.tiles([['🛣️','roads','government'],['🏫','public schools','government'],['📜','rules','government'],['🏪','most businesses','market']]),'The U.S. has both, so it is a mixed economy, not a pure market.')},
  ex:P(V.flow([['👵','farm like the grandparents did'],['🌾','share the harvest'],['🏷️','traditional economy']]),'Tradition answers the three questions, so the system is traditional.')},
'ss.gov':{
  big:P(V.cols([{icon:'📜',h:'Limited',col:ok,lines:['rulers must follow laws','courts can say no']},{icon:'👑',h:'Unlimited',col:no,lines:['rulers don\'t have to follow laws','no checks']}]),'Governments differ in who holds power and whether that power has limits.'),
  ways:{0:C('One person, a few people, or all the people: who rules decides the type.'),
    1:P(V.cols([{icon:'🗳️',h:'Direct democracy',col:B,lines:['everyone votes on every law']},{icon:'🧑‍💼',h:'Representative',col:Y,lines:['you elect people to vote for you','(the U.S.)']}]),'Two kinds of democracy.'),
    2:P(V.flow([['👑','a leader'],['📜','a constitution'],['⚖️','courts that can say no'],['✅','limited']]),'When a constitution and courts can stop the leader, the government is limited.'),
    3:P(V.tiles([['🇬🇧','United Kingdom','monarch + parliament'],['🇨🇦','Canada','monarch + parliament']]),'Both have a monarch AND laws that limit them: constitutional monarchies.')},
  ex:P(V.flow([['👑','a king'],['🏛️','limited by a parliament and a constitution'],['📜','constitutional monarchy']]),'A king whose power has limits is a constitutional monarch.')},
'ss.usc':{
  big:P(V.tiles([['🇺🇸','United States'],['🤝','shared: history, trade, landforms'],['🇨🇦','Canada']]),'Two neighbors with a lot in common and some key differences.'),
  ways:{0:C('What the two countries share on one side, what is different on the other.'),
    1:P(V.tiles([['🏔️','Rocky Mountains'],['🌾','Great Plains'],['🌊','Great Lakes'],['🪨','Canadian Shield']]),'Landforms that cross the border.'),
    2:P(V.bars([['United States',340,B,'about 340 million'],['Canada',41,'#ff6b6f','about 41 million']]),'Canada has a little more land, but about one-eighth as many people.'),
    3:P(V.cols([{icon:'🇺🇸',h:'United States',col:B,lines:['a president']},{icon:'🇨🇦',h:'Canada',col:no,lines:['a prime minister','(and a monarch)']}]),'Canada has no president.')},
  ex:P(V.flow([['❄️','the far north is very cold'],['🌡️','the south is warmer'],['🏙️','cities cluster near the border']]),'People settle where it is warmer, so most Canadians live near the U.S. border.')},
'ss.lat':{
  big:P(V.tiles([['🌮','Mexico'],['🌋','Central America'],['🏝️','the Caribbean'],['🏔️','South America']]),'The four parts of Latin America.'),
  ways:{0:P(V.cols([{icon:'🗣️',h:'Spanish',col:Y,lines:['most of Latin America','Spain colonized it']},{icon:'🗣️',h:'Portuguese',col:ok,lines:['Brazil','Portugal colonized it']}]),'The language a country speaks today shows who colonized it.'),
    1:C('The biggest landforms of South America.'),
    2:P(V.tiles([['🛕','Maya','Mexico and Central America'],['☀️','Aztec','Mexico'],['🏔️','Inca','the Andes']]),'Three great civilizations and where they were.'),
    3:P(V.tiles([['🇲🇽','Spanish','Mexico and many more'],['🇧🇷','Portuguese','Brazil'],['🇭🇹','French','Haiti'],['🇯🇲','English','Jamaica'],['🗣️','Quechua and more','Indigenous languages']]),'Many countries, many languages. Not everyone speaks Spanish.')},
  ex:P(V.flow([['⛵','Portugal colonized Brazil'],['🗣️','Portuguese became the language']]),'History explains the language.')},
's6.6':{
  big:P(V.cols([{icon:'🟥',h:'Element',col:no,lines:['one kind of atom']},{icon:'🧩',h:'Compound',col:Y,lines:['elements joined chemically','something new']},{icon:'🥗',h:'Mixture',col:ok,lines:['just mixed','can be separated']}]),'Three kinds of matter, from simplest to mixed.'),
  ways:{0:C('One color of brick, bricks snapped together, and bricks tossed in a bin: element, compound, mixture.'),
    1:P(V.stack([['oil: less dense, floats on top','#ffc83d'],['water: 1 g/cm³','#6fa8ff']],{bh:50}),'A glass with oil and water. The less dense liquid floats on top.'),
    2:P(V.cols([{icon:'🧪',h:'Chemical change',col:no,lines:['something NEW forms','gas','color change','heat or light','a precipitate']},{icon:'✂️',h:'Physical change',col:B,lines:['same stuff','melting','cutting','freezing']}]),'The signs of a chemical change on one side, physical changes on the other.'),
    3:P(V.flow([['🧊','ice'],['💧','water']],{sym:'melts →'}),'Ice and water are both water. Nothing new formed, so melting is a physical change.')},
  ex:P(V.bars([['water',1,B],['block',3,O]],{unit:' g/cm³'}),'Density = 30 g ÷ 10 cm³ = 3 g/cm³. That is more than water\'s 1, so the block sinks.')},
's6.7':{
  big:P(V.forces([{dir:'L',n:10,t:'10 N'},{dir:'R',n:15,t:'15 N'}],{icon:'📦',note:'net force: 5 N to the right'}),'Two forces pull opposite ways. Subtract: 15 − 10 = 5 N, toward the stronger side.'),
  ways:{0:P(V.forces([{dir:'L',n:10,t:'10 N'},{dir:'R',n:10,t:'10 N'}],{icon:'🪢',note:'balanced: net force 0, nobody moves'}),'A tug of war tie. Equal arrows mean no change in motion.'),
    1:C('Arrows for each force. The leftover after adding or subtracting is the net force.'),
    2:P(V.cols([{icon:'🧍',h:'You push the wall →',col:Y,lines:['force on the wall']},{icon:'🧱',h:'← The wall pushes you',col:B,lines:['force on YOU']}]),'Every push has an equal push back, on the other object.'),
    3:P(V.cols([{icon:'🚀',h:'Rocket pushes gas down',col:O,lines:['acts on the GAS']},{icon:'💨',h:'Gas pushes rocket up',col:ok,lines:['acts on the ROCKET']}]),'Two different objects, so the forces don\'t cancel. That is why the rocket goes up.')},
  ex:P(V.forces([{dir:'L',n:5,t:'friction 5 N'},{dir:'R',n:20,t:'push 20 N'}],{icon:'📦',note:'net force: 15 N to the right'}),'20 N right minus 5 N left leaves 15 N right, so the box speeds up.')},
's6.8':{
  big:P(V.flow([['🔋','stored (potential)'],['🏃','moving (kinetic)'],['🔥🔊','heat and sound']]),'Energy changes form. The total stays the same: none is made or destroyed.'),
  ways:{0:P(V.coaster(),'At the top the car has the most stored energy. Racing down, it turns into motion energy, fastest at the bottom.'),
    1:C('Each arrow is energy changing from one form to the next.'),
    2:P(V.row(V.circuit(true),V.circuit(false)),'Closed loop: electricity flows and the bulb lights. Open the switch: the loop breaks and the bulb goes out.'),
    3:P(V.bars([['at the start: stored',100,Y,'100 units'],['at the end: motion',85,ok,'85 units'],['heat and sound',15,no,'15 units']]),'Made-up numbers to show the idea: 85 + 15 = 100. The energy was not used up; some just became heat and sound.')},
  ex:P(V.flow([['⬆️','held high: potential'],['⬇️','falling: kinetic'],['💥','hits the ground: sound and heat']]),'The ball\'s energy changes form three times, and none of it disappears.')},
's6.8c':{
  big:P(V.colm(V.wave('t',{amp:24,n:2,plain:1,label:'transverse: wiggles side to side'}),V.wave('long')),'Top: a transverse wave wiggles across the direction it travels. Bottom: a longitudinal wave squeezes and stretches along it.'),
  ways:{0:C('A rope shaken up and down makes a transverse wave. A Slinky pushed in and out makes a longitudinal wave, like sound.'),
    1:P(V.flow(['🧍','🧍','🙋','🧍','🧍'],{sym:' '})+'<p class="dim" style="text-align:center;margin:4px 0 0">the wave moves ➜ the people stay put</p>','One person stands at a time. The wave travels around the stadium, but nobody leaves their seat: energy moves, not matter.'),
    2:P(V.colm(V.wave('t',{amp:12,n:2,plain:1,label:'small amplitude: quieter'}),V.wave('t',{amp:30,n:2,plain:1,label:'big amplitude: louder'}),V.wave('t',{amp:20,n:6,plain:1,label:'high frequency: higher pitch'})),'Taller waves carry more energy (louder). More waves per second means a higher pitch.'),
    3:P(V.cols([{icon:'🔊',h:'Sound',col:no,lines:['needs matter: air, water, solids','can\'t cross empty space']},{icon:'☀️',h:'Light',col:Y,lines:['needs nothing','crosses space from the Sun']}]),'Sound needs something to travel through. Light does not.')},
  ex:P(V.colm(V.wave('t',{amp:22,n:2,plain:1,label:'lower note'}),V.wave('t',{amp:22,n:4,plain:1,label:'higher note, same height'})),'Same height (amplitude), so the same loudness. More waves packed in (frequency) means the higher note.')},
's6.10':{
  big:P(V.tiles([['🪨','geosphere','rock'],['💧','hydrosphere','water'],['💨','atmosphere','air'],['🌳','biosphere','life']]),'Earth\'s four systems. They are always touching and changing each other.'),
  ways:{0:P(V.rings([['crust (thin)','#c08a52'],['mantle (thick)','#ff9a4a'],['outer core','#ffc83d'],['inner core','#ff6b6f']]),'Earth\'s layers like a peach: the thin skin is the crust, the thick fruit is the mantle, and the pit is the core.'),
    1:P(V.hub(['🌳','a tree'],[['🪨','grows in soil'],['💧','drinks rain'],['💨','breathes air'],['🌱','is alive']]),'One tree touches all four spheres.'),
    2:C('Every arrow is a way one kind of rock turns into another. Any rock can become any other.'),
    3:P(V.tiles([['🌋','igneous','→ can become sedimentary or metamorphic'],['🏜️','sedimentary','→ can become metamorphic or igneous'],['💎','metamorphic','→ can become igneous or sedimentary']]),'Every rock type has more than one path. There is no fixed order.')},
  ex:P(V.hub(['🌋','a volcano erupts'],[['🪨','new rock forms'],['💨','ash in the air'],['💧','ash in rivers'],['🌳','plants get buried']]),'One event touches all four spheres.')},
's6.9':{
  big:P(V.tilt(),'Earth is tilted. In June our half leans toward the Sun and gets more direct light; in December it leans away.'),
  ways:{0:P(V.flash(),'Straight-down light makes a small, bright spot (summer). Slanted light spreads out and is dimmer (winter).'),
    1:C('When the Sun, Earth and Moon line up, tides are bigger. At a right angle, tides are smaller.'),
    2:P(V.cols([{icon:'🤠',h:'Texas in June',col:O,lines:['tilted toward the Sun','summer']},{icon:'🧉',h:'Argentina in June',col:B,lines:['tilted away from the Sun','winter']}]),'Same month, opposite seasons, because the tilt points the two halves different ways.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['"Summer is when Earth is closest"']},{icon:'✅',h:'Fact',col:ok,lines:['Earth is closest in January','and it is winter in Texas']}]),'Distance does not cause the seasons. The tilt does.')},
  ex:P(V.flow([['🌍','tilted toward the Sun in June'],['☀️','direct rays, long days'],['🔥','summer in Texas']]),'The tilt explains the heat.')},
's6.11':{
  big:P(V.cols([{icon:'♻️',h:'Renewable',col:ok,lines:['sun','wind','trees (if replanted)']},{icon:'⛽',h:'Nonrenewable',col:no,lines:['oil','coal','natural gas']}]),'Some resources come back; some run out.'),
  ways:{0:C('An allowance keeps coming; savings run out once spent.'),
    1:P(V.stack([['1. Reduce: use less (best)','#5fd17a'],['2. Reuse','#ffc83d'],['3. Recycle','#ff9a4a']]),'The order matters. Using less comes first.'),
    2:P(V.cols([{icon:'👍',h:'Wind power: benefits',col:ok,lines:['clean','renewable']},{icon:'👎',h:'Wind power: costs',col:no,lines:['needs wind','needs land']}]),'Every choice has both sides.'),
    3:P(V.flow([['🥇','reduce'],['🥈','reuse'],['🥉','recycle']]),'Recycling is good, but it is third place.')},
  ex:P(V.tiles([['☀️','sun','renewable',ok],['🌬️','wind','renewable',ok],['🔥','natural gas','nonrenewable',no],['🛢️','oil','nonrenewable',no]]),'Sorted: natural gas is in the red group because it runs out.')},
's6.12':{
  big:P(V.hub(['🏞️','ecosystem'],[['🦊','animals (biotic)',ok],['🌱','plants (biotic)',ok],['☀️','sunlight (abiotic)',B],['💧','water (abiotic)',B],['🪨','soil (abiotic)',B]]),'Green boxes are living (biotic). Blue boxes are nonliving (abiotic). The ecosystem is all of them together.'),
  ways:{0:P(V.cols([{icon:'🎭',h:'Biotic: the cast',col:ok,lines:['plants','animals','fungi','bacteria']},{icon:'🏞️',h:'Abiotic: the set',col:B,lines:['sunlight','water','soil','temperature']}]),'The cast is everything living; the set is everything nonliving.'),
    1:C('Plus means the organism wins, minus means it is hurt, zero means no effect.'),
    2:P(V.rings([['ecosystem','#5fd17a'],['community','#35c2b4'],['population','#6fa8ff'],['organism','#c58cff']]),'Each level fits inside the next one, from one organism out to the whole ecosystem.'),
    3:P(V.flow([['🌳','a tree (living)'],['🍂','its dead leaves'],['✅','still biotic']]),'Dead leaves came from something living, so they count as biotic.')},
  ex:P(V.cols([{icon:'🐠',h:'Clownfish: +',col:ok,lines:['a safe place to hide']},{icon:'🪸',h:'Anemone: +',col:ok,lines:['gets cleaned']}]),'Both sides win (+/+): mutualism.')},
's6.13':{
  big:P(V.flow([['🦠','all living things are cells'],['🧱','cells are the basic unit of life'],['➗','new cells come from old cells']]),'The three parts of cell theory.'),
  ways:{0:P(V.cell(true),'The purple circle is the nucleus, the director\'s office with the DNA instructions. The green edge is the membrane, the stage door.'),
    1:C('One cell has a nucleus and one does not.'),
    2:P(V.cols([{icon:'🌱',h:'Autotroph',col:ok,lines:['makes its own food','plants (photosynthesis)']},{icon:'🦊',h:'Heterotroph',col:O,lines:['eats other things','animals, fungi']}]),'Make it, or eat it.'),
    3:P(V.cols([{icon:'🌱',h:'Plants',col:ok,lines:['make their own food']},{icon:'🍄',h:'Fungi',col:O,lines:['can\'t make food','they are NOT plants']}]),'Fungi look plant-like, but they can\'t make their own food.')},
  ex:P(V.flow([['🍄','a mushroom'],['🚫','no photosynthesis'],['🍽️','heterotroph']]),'A mushroom can\'t make food from sunlight, so it is a heterotroph.')},
's6.lab':{
  big:P(V.cols([{icon:'🎛️',h:'Independent',col:Y,lines:['the ONE thing I change']},{icon:'📏',h:'Dependent',col:ok,lines:['what I measure']},{icon:'🔒',h:'Controlled',col:B,lines:['everything else stays the same']}]),'The three kinds of variables in a fair test.'),
  ways:{0:P(V.flow([['☀️','sunlight: I change it'],['📈','plant height: it responds']]),'The independent variable comes first; the dependent variable depends on it.'),
    1:P(V.tiles([['💭','Hypothesis','a testable guess'],['📚','Theory','a well-tested explanation of WHY'],['📐','Law','what ALWAYS happens']]),'Three science words that are easy to mix up.'),
    2:C('The tool that matches each measurement, and its unit.'),
    3:P(V.cols([{icon:'❌',h:'Changed two things',col:no,lines:['more light AND more water','which one made it grow?']},{icon:'✅',h:'Changed one thing',col:ok,lines:['more light only','now you know']}]),'Change two things and you can\'t tell which one caused the result.')},
  ex:P(V.cols([{icon:'🎛️',h:'Change',col:Y,lines:['sunlight']},{icon:'📏',h:'Measure',col:ok,lines:['plant height']},{icon:'🔒',h:'Keep the same',col:B,lines:['water','soil','pot','plant type']}]),'The plant experiment sorted into the three kinds of variables.')}
};
const S=(art,cap)=>({art,cap}),G=ok,R=no,D='#7c8fa3';
const rd=(text,marks,items,end,caps,o)=>V.chainSteps(items,Object.assign({end,caps,top:k=>V.read(text,marks,k)},o||{}));
const CS=(items,end,caps,o)=>V.chainSteps(items,Object.assign({end,caps},o||{}));
const STEPS={
'm6.3':[
  S(V.numline({min:-6,max:3,step:1,every:1,marks:[{v:2,t:'2'},{v:-5,t:'−5'},{v:0,t:'0'},{v:-1,t:'−1'}]}),'Each number gets a dot on the number line. Numbers below zero sit to the LEFT of 0.'),
  S(V.numline({min:-6,max:3,step:1,every:1,marks:[{v:2,t:'2',col:D},{v:-5,t:'−5 smallest',col:G},{v:0,t:'0',col:D},{v:-1,t:'−1',col:D}]}),'The farther left, the smaller. −5 is farthest left, so it is the least, even though 5 looks big.'),
  S(V.numline({min:-6,max:3,step:1,every:1,marks:[{v:-5,t:'1st',col:G},{v:-1,t:'2nd',col:G},{v:0,t:'3rd',col:G},{v:2,t:'4th',col:G}],jumps:[{a:-5,b:-1},{a:-1,b:0},{a:0,b:2}]}),'Read the dots left to right: −5, −1, 0, 2. That is least to greatest.')],
'm6.7':[
  S(V.math([['3','+','4','×',{t:'(6 − 2)',bx:Y,c:Y},'²'],['3','+','4','×',{t:'4',c:Y,bx:Y},'²']],{links:[{a:[0,4],b:[1,4],t:'6 − 2 = 4'}]}),'Parentheses go first. The yellow box (6 − 2) becomes 4, and everything else is copied down unchanged.'),
  S(V.math([['3','+','4','×',{t:'4²',bx:O,c:O}],['3','+','4','×',{t:'16',c:O,bx:O}]],{links:[{a:[0,4],b:[1,4],t:'4 × 4 = 16',c:O}]}),'Exponents are next. 4² means 4 × 4, so it becomes 16.'),
  S(V.math([['3','+',{t:'4 × 16',bx:B,c:B}],['3','+',{t:'64',c:B,bx:B}],[{t:'67',c:G,bx:G}]],{links:[{a:[0,2],b:[1,2],t:'4 × 16 = 64',c:B},{a:[1,0],b:[2,0],c:G},{a:[1,2],b:[2,0],c:G,t:'add last'}]}),'Multiply before adding: 4 × 16 = 64. Adding comes last: 3 + 64 = 67.')],
'm6.9':[
  S(V.math([[{t:'4',c:O,bx:O,sub:'times 4'},{t:'x',c:Y},'=','28']],{s:30}),'4x means 4 times x. Something was multiplied by 4 to make 28.'),
  S(V.math([[{t:'4x',c:Y},'=','28'],[{t:'4x ÷ 4',c:Y},'=',{t:'28 ÷ 4',c:B}]],{s:26,links:[{a:[0,0],b:[1,0],t:'÷ 4',dx:-8},{a:[0,2],b:[1,2],t:'÷ 4',c:B}]}),'Undo the multiply with a divide, and do it to BOTH sides so the equation stays balanced.'),
  S(V.math([[{t:'x',c:Y},'=',{t:'7',c:G,bx:G}],[{t:'4 × 7 = 28 ✓',c:G}]],{s:28,gap:12}),'x = 7. Check it by putting 7 back in: 4 × 7 = 28, so it works.')],
'm6.4':[
  S(V.math([[{t:'5 songs'},'→',{t:'20 min'}],[{t:'1 song',c:Y,bx:Y},'→',{t:'4 min',c:Y,bx:Y}]],{s:22,links:[{a:[0,0],b:[1,0],t:'÷ 5',dx:-8},{a:[0,2],b:[1,2],t:'÷ 5'}]}),'Divide both sides of the ratio by 5 to find the time for ONE song: 20 ÷ 5 = 4 minutes. That is the unit rate.'),
  S(V.math([[{t:'1 song',c:Y},'→',{t:'4 min',c:Y}],[{t:'8 songs',c:G,bx:G},'→',{t:'32 min',c:G,bx:G}]],{s:22,links:[{a:[0,0],b:[1,0],t:'× 8',dx:-8},{a:[0,2],b:[1,2],t:'× 8',c:G}]}),'Now multiply both sides by 8: 8 songs take 8 × 4 = 32 minutes.')],
'm6.8':[
  S(V.halfbox({b:10,h:6,note:'the triangle is half of the 10 × 6 box'}),'Draw the box around the triangle. The triangle fills exactly half of it, which is why the formula has ½.'),
  S(V.math([['½','×',{t:'10',c:Y},'×',{t:'6',c:G}],['½','×',{t:'60',c:B,bx:B,sub:'the whole box'}],[{t:'30',c:G,bx:G,sub:'half the box'}]],{links:[{a:[0,2],b:[1,2],c:B},{a:[0,4],b:[1,2],c:B},{a:[1,2],b:[2,0],c:G,t:'half of 60'}]}),'10 × 6 = 60 is the whole box. Half of the box is the triangle: 30 square cm.')],
'm6.11':[
  S(V.colm(V.bars([['4',4],['7',7],['10',10]],{max:10}),V.math([['4','+','7','+','10','=',{t:'21',c:Y,bx:Y}]],{s:22})),'Three bars of different heights. Adding them gives the total: 21.'),
  S(V.colm(V.bars([['share 1',7,G],['share 2',7,G],['share 3',7,G]],{max:10}),V.math([['21','÷','3','=',{t:'7',c:G,bx:G}]],{s:22})),'Share the 21 equally among the 3 numbers: each gets 7. The mean is what every bar would be if they were evened out.')],
'm6.6':[
  S(V.flow([['🎟️','tickets t: you choose'],['💵','cost c: depends on t']],{sym:'changes →'}),'You pick how many tickets (independent). The cost follows from that choice (dependent).'),
  S(V.table([['1','8'],['2','16'],['3','24'],['t','8 × t']],['tickets t','cost c'],{hi:[1]}),'Each new ticket adds $8, so the cost is always 8 times the tickets: c = 8t.'),
  S(V.math([['c','=','8',{t:'t',c:Y,bx:Y}],['c','=','8','×',{t:'5',c:Y,bx:Y}],['c','=',{t:'40',c:G,bx:G}]],{links:[{a:[0,3],b:[1,4],t:'put in 5'},{a:[1,4],b:[2,2],c:G,t:'8 × 5'}]}),'Swap t for 5 and do the math: 8 × 5 = 40. Five tickets cost $40.')],
'm6.14':[
  S(V.numline({min:0,max:100,step:5,every:20,marks:[{v:80,t:'80',col:B},{v:55,t:'55',col:Y}],jumps:[{a:80,b:55,t:'− 25 debit',col:R}]}),'Start at $80. The debit card takes $25 out right away, so jump back 25: 55.'),
  S(V.numline({min:0,max:100,step:5,every:20,marks:[{v:55,t:'55',col:D},{v:95,t:'95',col:G}],jumps:[{a:55,b:95,t:'+ 40 deposit',col:G}]}),'A deposit puts money in, so jump forward 40 from 55: $95.')],
'ss.hum':[
  S(V.colm(V.math([['5,000','÷','50','=',{t:'100',c:B,bx:B}]],{s:22}),V.bars([['Town A',100,B]],{max:300,unit:' per sq mi'})),'Density means people per square mile. Town A spreads 5,000 people over 50 square miles: 100 in each one.'),
  S(V.colm(V.math([['3,000','÷','10','=',{t:'300',c:O,bx:O}]],{s:22}),V.bars([['Town A',100,B],['Town B',300,O]],{unit:' per sq mi'})),'Town B packs 3,000 people into just 10 square miles: 300 in each. Its bar is three times taller, so B is denser.')],
'e6.2':rd('The usually talkative girl was reticent at the audition, barely saying a word.',[['reticent',0,'new word',Y],['barely saying a word',0,'clue',B],['usually talkative',1,'contrast',O]],
  [['🔎','clue: "barely saying a word"'],['↔️','contrast: "usually talkative"']],['📖','reticent = quiet, holding back'],
  ['The blue clue right after the word tells what she did: almost nothing.','"Usually" sets up a contrast: she normally talks a lot, but not this time. Both clues point to quiet.']),
'e6.6':rd('Mara checked the clock again and tapped her foot.',[['checked the clock again',0,'clue',B],['tapped her foot',0,'clue',O]],
  [['📄','clues: clock, foot tapping'],['🧠','I know: that is waiting']],['💡','Mara is impatient'],
  ['Two clues from the text: she keeps checking the time and tapping her foot.','Add what you know: people do both when they are tired of waiting. Clues + what you know = inference.'],{syms:['+']}),
'e6.7':CS([['😰','conflict: stage fright'],['🧊','climax: she freezes'],['🤝','change: she asks for help']],['💡','asking for help makes you stronger'],
  ['The problem she has to face.','The most intense moment: the fear wins for a second.','What she learns to do differently. Turn that change into a life lesson.']),
'e6.8d':CS([['🔎','signals: "the problem", "to fix this"'],['🧱','structure: problem → solution']],['☂️','bee loss is serious, and people are fixing it'],
  ['Signal words tell you how the article is built.','A problem first and a fix after is problem and solution. The central idea covers both halves.']),
'e6.8e':rd('Schools should start later. Teens who sleep 8+ hours score higher (study). Some say buses cost more, but districts that switched saved on absences.',
  [['Schools should start later.',0,'claim',Y],['Teens who sleep 8+ hours score higher (study).',1,'evidence',B],['Some say buses cost more',2,'counter',R],['districts that switched saved on absences',2,'rebuttal',G]],
  [['📣','claim'],['📊','evidence'],['🔄','counterargument']],['🛡️','rebuttal: savings on absences'],
  ['The claim is what the writer wants you to believe.','The evidence is the proof: a study.','The counterargument is the other side. Right after "but" comes the rebuttal, the writer\'s answer to it.']),
'e6.12':CS([['📣','claim: shy → confident'],['📄','evidence 1: "She whispered her lines."'],['📄','evidence 2: "She stepped forward and sang."']],['🧠','explain: fear → courage'],
  ['Start with a claim that answers the question.','Proof from the beginning of the story.','Proof from the end. Then explain how the two quotes show the change.']),
'e6.8b':rd('MAX: (Looking at his shoes.) "Sure. I\'ll sing the solo."',[['"Sure. I\'ll sing the solo."',0,'words',B],['(Looking at his shoes.)',1,'action',O]],
  [['🗣️','words: yes'],['👟','action: looks down'],['⚖️','they don\'t match']],['😟','nervous or unwilling'],
  ['His words agree to sing.','The stage direction in parentheses shows what he does: he looks at his shoes.','When words and actions disagree, believe the actions.']),
'e6.9':rd('The old house groaned and sighed as the storm clawed at its windows.',[['groaned and sighed',0,'human action',B],['clawed',0,'human/animal action',O],['old house',1,'mood',R]],
  [['🏚️','a house can\'t groan; a storm can\'t claw'],['😨','it feels alive and threatening']],['💡','personification for a spooky mood'],
  ['Things that are not alive are doing living things\' actions: that is personification.','Why the author did it: a house that groans and a storm that claws make the scene tense and spooky.']),
's6.6':[
  S(V.math([['30 g','÷',{t:'10 cm³'},'=',{t:'3 g/cm³',c:Y,bx:Y}]],{s:22}),'Density is mass divided by volume: how much stuff is packed into each cube. Here 3 grams fill each cubic cm.'),
  S(V.scale('block 3','water 1',{tip:-1,note:'3 is more than 1'}),'The block is three times as dense as water, so it is heavier for its size. Denser than water means it sinks.')],
's6.7':[
  S(V.forces([{dir:'R',n:20,t:'20 N'},{dir:'L',n:5,t:'5 N',col:R}],{icon:'📦',note:'push 20 N right · friction 5 N left'}),'Two forces pull opposite ways. When they point opposite ways, subtract.'),
  S(V.forces([{dir:'R',n:15,t:'15 N',col:G}],{icon:'📦',note:'20 − 5 = 15 N to the right'}),'What is left over after they cancel is the net force: 15 N toward the bigger push, so the box speeds up to the right.')],
's6.8':CS([['⬆️','held up: stored (potential)'],['⬇️','falling: potential → kinetic']],['💥','hit: kinetic → sound and heat'],
  ['Up high, the ball has stored energy because of gravity.','As it falls, the stored energy turns into motion energy. Faster and faster.'],{top:k=>V.coaster()}),
's6.8c':[
  S(V.colm(V.wave('t',{amp:22,n:2,plain:1,label:'lower note'}),V.wave('t',{amp:22,n:4,plain:1,label:'higher note',col:'#ff8fc1'})),'A higher note is a higher pitch. Look at the pink wave: its waves are squeezed closer together.'),
  S(V.colm(V.wave('t',{amp:22,n:2,plain:1,label:'2 waves'}),V.wave('t',{amp:22,n:4,plain:1,label:'4 waves: higher frequency',col:'#ff8fc1'})),'More waves pass each second, so the frequency is higher. But both waves are just as tall: same amplitude, so the same loudness.')],
's6.10':CS([['🌋','geosphere: lava, new rock'],['🌫️','atmosphere: ash and gas'],['🦌','biosphere: living things affected']],['💧','hydrosphere: ash in rivers'],
  ['The rock part of Earth changes first.','The air fills with ash and gas.','Plants and animals are hit next. The last sphere, water, shows up in the answer.']),
's6.9':CS([['🌍','north half tilts toward the Sun'],['☀️','direct light, longer days']],['🔥','warmer: summer'],
  ['In June the Northern Hemisphere leans toward the Sun.','Light hits more straight on and days are longer, so Texas heats up.'],{top:k=>k===0?V.tilt():V.flash()}),
's6.11':CS([['⏳','formed over millions of years'],['🏭','we use it much faster']],['🚫','nonrenewable'],
  ['Natural gas takes millions of years to form.','We burn it far faster than nature can make more, so it can run out.']),
's6.12':CS([['🐠','clownfish: protected (+)'],['🌺','anemone: cleaned (+)']],['🤝','both +: mutualism'],
  ['The clownfish gets a safe home. That is a plus for it.','The anemone gets cleaned. A plus for it too. Plus and plus is mutualism.'],{syms:['+'],endSym:'='}),
's6.13':CS([['🍄','no chlorophyll: can\'t make food'],['🪵','absorbs food from dead stuff']],['🍽️','heterotroph'],
  ['Autotrophs make food from sunlight with chlorophyll. Mushrooms do not have it.','Mushrooms get food by breaking down dead material, so they are heterotrophs.']),
's6.lab':CS([['🔧','independent: hours of sunlight'],['📏','dependent: plant height']],['⚖️','controlled: same water, soil, pot, plant'],
  ['The thing YOU change on purpose.','The thing you measure to see what happened. Everything else stays the same so the test is fair.']),
'ss.geo':CS([['⬆️','30°N: north of the Equator'],['⬅️','95°W: west of the Prime Meridian']],['🌎','Northern and Western Hemispheres'],
  ['Latitude counts up or down from the Equator. N means north.','Longitude counts left or right from the Prime Meridian. W means west.'],{top:k=>V.globe({pin:'Houston'})}),
'ss.econ':CS([['❓','who decides what to make?'],['👵','custom and tradition decide']],['🌾','traditional economy'],
  ['The key question for every economy.','Not a government and not buyers and sellers: the way it has always been done.']),
'ss.gov':CS([['👑','how many rule? one: a monarch'],['📜','limited? yes, by law']],['🏛️','constitutional monarchy'],
  ['One ruler means a monarchy.','A parliament and a constitution limit the power. A limited monarchy is a constitutional monarchy.']),
'ss.usc':CS([['🥶','north: very cold, permafrost'],['🌾','south: milder, farmland, U.S. trade']],['🏙️','cities near the border'],
  ['The far north is frozen ground. Hard to farm or build.','The south is warmer, can grow food and trades with the U.S. People go where life is easier.']),
'ss.lat':CS([['📜','1494 treaty splits the Americas'],['🇵🇹','Brazil is on Portugal\'s side']],['🗣️','Portuguese is spoken'],
  ['Spain and Portugal drew a line through the Americas.','Brazil fell on Portugal\'s side, so Portugal settled it and brought its language.'])
};
const WALK={
'm6.7':{2:[{t:'12 ÷ 3 × 2: ÷ and × are a tie, so start on the LEFT: 12 ÷ 3 = 4.',art:V.math([[{t:'12 ÷ 3',bx:Y,c:Y},'×','2'],[{t:'4',c:Y,bx:Y},'×','2']],{links:[{a:[0,0],b:[1,0],t:'left first'}]}),cap:'The leftmost of the tied steps goes first. 12 ÷ 3 becomes 4.'},
          {t:'Then 4 × 2 = 8.',art:V.math([[{t:'4 × 2',bx:B,c:B}],[{t:'8',c:ok,bx:ok}]],{links:[{a:[0,0],b:[1,0],c:B}]}),cap:'Now only one step is left. The answer is 8.'},
          {t:'Going right to left would give 12 ÷ 6 = 2. That is the wrong answer.',art:V.math([['12','÷',{t:'3 × 2',bx:no,c:no}],[{t:'2 ✗',c:no}]],{links:[{a:[0,2],b:[1,0],c:no,t:'wrong order'}]}),cap:'Doing the × first changes the answer. Ties always go left to right.'}],
         3:[{t:'3 + 4 × 2: multiply comes before add, even though + is first.',art:V.math([['3','+',{t:'4 × 2',bx:Y,c:Y}],['3','+',{t:'8',c:Y,bx:Y}]],{links:[{a:[0,2],b:[1,2],t:'× first'}]}),cap:'The × part is boxed because it goes first: 4 × 2 = 8.'},
          {t:'Then add: 3 + 8 = 11.',art:V.math([['3','+','8'],[{t:'11 ✓',c:ok,bx:ok}]],{links:[{a:[0,0],b:[1,0],c:ok},{a:[0,2],b:[1,0],c:ok}]}),cap:'Adding comes last: 11.'},
          {t:'The trap: adding first gives 7 × 2 = 14.',art:V.math([[{t:'3 + 4',bx:no,c:no},'×','2'],[{t:'14 ✗',c:no}]],{links:[{a:[0,0],b:[1,0],c:no,t:'wrong order'}]}),cap:'Same numbers, wrong order, wrong answer.'}]},
'm6.9':{0:[{t:'x + 5 = 12 is a balanced scale: x and 5 on the left, 12 on the right.',art:V.scale('x + 5','12',{tip:0,note:'balanced'}),cap:'Both sides weigh the same. That is what the = sign means.'},
          {t:'Take 5 off BOTH sides so it stays balanced.',art:V.math([['x','+','5','=','12'],['x','+','5',{t:'− 5',c:no,bx:no},'=','12',{t:'− 5',c:no,bx:no}],['x','=',{t:'7',c:ok,bx:ok}]],{s:24,gap:14}),cap:'Whatever you do to one side, you do to the other.'},
          {t:'12 − 5 = 7, so x = 7.',art:V.scale('x','7',{tip:0,note:'x = 7'}),cap:'The scale is still balanced, and now x is alone: x = 7.'}]},
'm6.4':{2:[{t:'Percent means out of 100. 10% is one tenth: 60 ÷ 10 = 6.',art:V.math([['10%','of','60'],[{t:'6',c:Y,bx:Y}]],{links:[{a:[0,2],b:[1,0],t:'÷ 10'}]}),cap:'10% is the easy one: move the decimal one place, or divide by 10.'},
          {t:'20% is two 10%s: 6 + 6 = 12.',art:V.colm(V.bars([['10%',6,'#6fa8ff'],['10%',6,'#6fa8ff'],['20%',12,ok]],{max:14}),V.math([['6','+','6','=',{t:'12',c:ok,bx:ok}]])),cap:'Two bars of 6 make one bar of 12. So 20% of 60 is 12.'}]}
};
for(const k in WALK){if(!ART[k])ART[k]={};ART[k].ways=ART[k].ways||{};for(const i in WALK[k])ART[k].ways[i]=Object.assign({},ART[k].ways[i],{walk:WALK[k][i]})}
const STEP_ART={};for(const k in STEPS)STEP_ART[k]={ex:{steps:STEPS[k]}};window.HQ_LESSON_STEPS=STEP_ART;
V.merge(window.HQ_LESSONS,ART);V.merge(window.HQ_LESSONS,STEP_ART);
window.HQ_LESSON_ART=ART;
})();
