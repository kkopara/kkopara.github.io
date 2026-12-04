(function(){
const V=window.HQ_VIS;if(!V||!window.HQ_LESSONS)return;
const P=(art,cap)=>({art,cap}),C=(cap)=>({cap});
const ART={
'm4.2':{
  big:P(V.flow([['1','one'],['10','ten = 10 ones'],['100','hundred = 10 tens'],['1,000','thousand = 10 hundreds']],{sym:'×10 →'}),
    'Each box is 10 of the box before it. Every time a digit moves one place to the left, it is worth 10 times more.'),
  ways:{0:C('Each digit of 34,512 sits in its own column. The column name tells you what that digit is worth: the 4 is in thousands, so it means 4,000.'),
    1:P(V.flow([['3','30,000'],['4','4,000'],['5','500'],['1','10'],['2','2']],{sym:'+'}),'Each digit turned into what it is really worth. Add the pieces back together and you get 34,512 again.'),
    2:C('The line shows 4,000 on one end and 5,000 on the other. 4,720 is past the halfway mark (4,500), so it is closer to 5,000.'),
    3:P(V.flow([['4<u>7</u>,382','underline the thousands digit'],['3','look next door'],['3 is 4 or less','keep the 7'],['47,000','zeros after it']]),'The four moves of the look-next-door rule, in order, on 47,382.')},
  ex:P(V.numline({min:47000,max:48000,step:100,every:500,label:v=>v.toLocaleString('en-US'),marks:[{v:47382,t:'47,382'},{v:47500,t:'halfway',col:'#b6c6d6'}]}),
    '47,382 sits on the left side of the halfway mark (47,500), so it is closer to 47,000.')},
'm4.4f':{
  big:P(V.groups(3,4,{label:'3 groups of 4 = 12'}),'Three circles, four dots in each. Multiplying 3 × 4 is just counting equal groups fast: 4 + 4 + 4 = 12.'),
  ways:{0:P(V.row(V.grid(3,7,{under:'3 rows of 7 = 21'}),V.grid(7,3,{under:'7 rows of 3 = 21'})),'The same 21 squares, just turned sideways. 3 × 7 and 7 × 3 are the same amount.'),
    1:P(V.flow([['6','start'],['12','× 2'],['24','× 4'],['48','× 8']],{sym:'double →'}),'Doubling three times. Each arrow doubles the number before it, so 6 doubled three times is 8 × 6 = 48.'),
    2:P(V.bars([['10 × 7',70,'#6fa8ff'],['take one 7',7,'#ff6b6f'],['9 × 7',63,'#5fd17a']]),'The bars show 10 sevens (70). Take away one seven and the green bar is what is left: 9 × 7 = 63.'),
    3:C('The rectangle is split into a 7 × 5 part and a 7 × 3 part. Two easy facts, added together, make the hard one: 35 + 21 = 56.')},
  ex:P(V.grid(6,8,{split:[5],top:'5 + 3 = 8',side:'6',under:'6 × 5 = 30 and 6 × 3 = 18'}),'Eight columns split into 5 (blue) and 3 (orange). 30 + 18 = 48, so 6 × 8 = 48.')},
'm4.4d':{
  big:P(V.flow([['✂️','break apart: 30 + 4 and 20 + 6'],['✖️','multiply the pieces'],['➕','add them back: 884']]),'The three moves for any big multiplication. Breaking numbers apart turns one hard problem into a few easy ones.'),
  ways:{0:C('The big rectangle is 34 wide and 26 tall, cut into four boxes. Each box is an easy multiplication. The four answers add up to 884.'),
    1:P(V.bars([['30 × 20',600],['30 × 6',180],['4 × 20',80],['4 × 6',24],['all of it',884,'#5fd17a']]),'Each bar is one piece of 34 × 26. The 30 × 20 piece is the biggest by far, which is why estimating with tens gets you close.'),
    2:P(V.flow(['34 × 20','34 × 2 × 10','68 × 10','680'],{sym:'='}),'20 is 2 tens, so do the easy fact first (34 × 2) and then make it ten times bigger by adding a zero.'),
    3:P(V.table([['','','3','4'],['×','','2','6'],['','2','0','4'],['+','6','8','0'],['','8','8','4']],null,{hi:[]})+'<p class="dim" style="text-align:center;margin:6px 0 0">204 = 34 × 6 · 680 = 34 × 20</p>','The stacked way. The first line under the bar is 34 × 6, the next is 34 × 20, and adding them gives 884.')},
  ex:P(V.table([['','<b>20</b>','<b>3</b>'],['<b>10</b>','200','30'],['<b>4</b>','80','12']],['×','','']),'An area model for 23 × 14: 23 splits into 20 and 3, 14 splits into 10 and 4. The four boxes add up: 200 + 30 + 80 + 12 = 322.')},
'm4.4e':{
  big:P(V.groups(4,5,{label:'20 shared into 4 groups = 5 each'}),'Twenty dots dealt into four equal circles. Each circle gets 5, so 20 ÷ 4 = 5. Dividing is sharing equally.'),
  ways:{0:P(V.flow([['🏠🏠🏠🏠','4 shelters, 92 bags'],['20 each','uses 80'],['12 left','3 more each'],['23 each','20 + 3']]),'Sharing in big chunks first, then small ones. Each shelter ends up with 23 sandbags.'),
    1:P(V.cols([{icon:'✖️',h:'Multiply',col:'#6fa8ff',lines:['4 × 23 = 92','23 × 4 = 92']},{icon:'➗',h:'Divide',col:'#ff9a4a',lines:['92 ÷ 4 = 23','92 ÷ 23 = 4']}]),'One fact family: the same three numbers (4, 23, 92) make two multiplications and two divisions.'),
    2:P(V.bars([['10 groups of 4',40],['10 more groups',40],['3 more groups',12,'#ff9a4a']]),'Each bar is a chunk taken away from 92. 40 + 40 + 12 = 92, and the groups add up to 10 + 10 + 3 = 23.'),
    3:P(V.cycle([['➗','Divide'],['✖️','Multiply'],['➖','Subtract'],['⬇️','Bring down']],{center:'repeat'}),'The four long-division steps go around in a loop. Keep going around until there is nothing left to bring down.')},
  ex:P(V.groups(5,11,{label:'5 groups of 11, with 2 left over'}),'57 dots dealt into 5 equal groups: each gets 11 (that uses 55), and 2 are left over. So 57 ÷ 5 = 11 R2.')},
'm4.4h':{
  big:P(V.cols([{icon:'✖️',h:'Multiply',col:'#6fa8ff',lines:['You know the groups and how many in each','You want the total']},{icon:'➗',h:'Divide',col:'#ff9a4a',lines:['You know the total','You want how many in each, or how many groups']}]),'The question to ask in every word problem: do I know the total (divide) or am I building it (multiply)?'),
  ways:{0:P(V.flow([['🔍','read the last sentence'],['✏️','underline what it asks'],['⭕','circle the numbers you need'],['🚫','cross out the extras']]),'The order to read a word problem in. Finding the question first tells you which numbers matter.'),
    1:C('The long bar is the total, cut into equal boxes. Know the boxes, want the bar? Multiply. Know the bar, want one box? Divide.'),
    2:P(V.cols([{icon:'✖️',h:'Multiply clues',col:'#6fa8ff',lines:['each','per','groups of','rows of','times as many']},{icon:'➗',h:'Divide clues',col:'#ff9a4a',lines:['shared equally','split into','how many in each','how many groups']}]),'The two lists of clue words side by side. They are hints, not rules, so always picture the story too.'),
    3:P(V.tiles([['🚐','trip 1','6 kids'],['🚐','trip 2','6 kids'],['🚐','trip 3','6 kids'],['🚐','trip 4','6 kids'],['🚐','trip 5','3 kids','#ff9a4a']]),'27 kids, 6 seats. Four full trips carry 24, and the last 3 kids still need a fifth trip.')},
  ex:P(V.barmodel(6,'58 mi','? miles in 6 hours',{under:'58 × 6 = 348 miles'}),'Six equal boxes, one for each hour, each 58 miles. We know the boxes and want the whole bar, so we multiply.')},
'm4.3':{
  big:P(V.frac(3,4,{w:300}),'The whole bar is cut into 4 equal parts (the bottom number). 3 parts are shaded (the top number). That is 3/4.'),
  ways:{0:C('Two bars the same length. One is cut in 4 with 3 shaded, the other in 8 with 6 shaded. The shaded part is the same size, so 3/4 = 6/8.'),
    1:C('The space from 0 to 1 is cut into 4 equal jumps. Three jumps land on 3/4, a real spot on the line between 0 and 1.'),
    2:P(V.colm(V.frac(2,3,{label:'2/3',w:240}),V.frac(4,6,{label:'4/6',w:240})),'Cut every third in half and you get sixths. The shaded amount does not change: 2/3 = 4/6.'),
    3:P(V.colm(V.frac(5,8,{label:'5/8',w:240}),V.frac(3,8,{label:'3/8',w:240}),V.frac(3,5,{label:'3/5',w:240,col:'#5fd17a'})),'Same size pieces: 5/8 is more than 3/8. Same number of pieces: fifths are bigger than eighths, so 3/5 is more than 3/8.')},
  ex:P(V.colm(V.frac(3,4,{label:'3/4',w:240}),V.frac(6,8,{label:'6/8',w:240}),V.frac(5,8,{label:'5/8',w:240,col:'#6fa8ff'})),'3/4 is the same as 6/8. Next to 5/8, the 6/8 bar has one more piece shaded, so 3/4 inch is more rain.')},
'm4.5':{
  big:P(V.grid(3,5,{top:'5 ft',side:'3 ft',under:'area = 15 squares inside · perimeter = 16 ft around',wide:120}),'The blue squares inside are the area (15 square feet). The yellow line around the edge is the perimeter (5 + 3 + 5 + 3 = 16 feet).'),
  ways:{0:C('A rectangle on grid paper: 3 rows with 5 squares in each. Count them or multiply 3 × 5: 15 squares.'),
    1:P(V.rect('5','3',{walk:true,inside:'walk the fence',note:'5 + 3 + 5 + 3 = 16'}),'The dashed green path walks all the way around. Add every side you pass: 16.'),
    2:P(V.cols([{icon:'🟦',h:'Area',col:'#6fa8ff',lines:['A = l × w','space inside','square units']},{icon:'🟨',h:'Perimeter',col:'#ffc83d',lines:['P = 2l + 2w','distance around','units']}]),'The two formulas side by side. Area counts squares inside; perimeter adds the sides.'),
    3:P(V.rect('9 ft','? ft',{inside:'area = 36 sq ft',note:'9 × ? = 36, so ? = 4'}),'One side is missing. The area tells us 9 times the missing side is 36, and 9 × 4 = 36.')},
  ex:P(V.rect('9 ft','4 ft',{inside:'A = 9 × 4 = 36 sq ft',note:'P = 9 + 4 + 9 + 4 = 26 ft'}),'The garden: inside is the area (36 square feet), the edge all the way around is the perimeter (26 feet).')},
'r4.9d':{
  big:P(V.cols([{icon:'☂️',h:'Central idea',col:'#ffc83d',lines:['what the WHOLE text is mostly about','the details are the proof']},{icon:'➡️',h:'Cause → effect',col:'#35c2b4',lines:['cause: WHY it happened','effect: WHAT happened']}]),'The two big things this lesson teaches you to find in nonfiction.'),
  ways:{0:P(V.hub(['☂️','Storms change towns'],[['🌊','floods streets'],['🏚️','wreck houses'],['🧱','towns build walls']]),'The central idea is in the middle. Each detail connects to it, like things under one umbrella.'),
    1:P(V.stack([['Title','#ffc83d','look here'],['Headings','#ff9a4a','look here'],['First paragraph','#5fd17a','look here'],['Middle paragraphs','#6fa8ff','the proof'],['Last paragraph','#5fd17a','look here']]),'The parts of an article, top to bottom. The central idea usually shows up in the yellow, orange and green parts.'),
    2:C('The signal words in a row. When you see one, a cause and an effect are close by.'),
    3:P(V.flow([['🌡️','warm Gulf water'],['🌀','hurricane grows'],['🌊','huge storm surge'],['🏘️','town floods']]),'A cause-and-effect chain. Each box causes the next one, so every effect can also be a cause.')},
  ex:P(V.flow([['🌀','1900 hurricane'],['🌊','ocean rushed over the island'],['🧱','city built a 17-foot seawall']]),'Read the arrows as "so": the hurricane came, so the ocean flooded the island, so the city built the wall.')},
'r4.8':{
  big:P(V.tiles([['🏔️','Plot','what happens'],['🧒','Character','who changes'],['💡','Theme','the life lesson, as a sentence']]),'The three parts of every story this lesson looks at.'),
  ways:{0:C('The plot climbs like a mountain: the problem starts it, things get harder on the way up, the climax is the top, then it settles down.'),
    1:P(V.flow([['😨','start: scared'],['⚡','what happens'],['💪','end: brave']]),'Compare the character at the start and at the end. The middle box, what changed them, is where the theme hides.'),
    2:P(V.cols([{icon:'🏷️',h:'Topic: one word',col:'#ff6b6f',lines:['"Courage"']},{icon:'💡',h:'Theme: a full sentence',col:'#5fd17a',lines:['"Being brave means doing the right thing even when you are scared."']}]),'A topic is one word. A theme is a full sentence that could teach someone in real life.'),
    3:P(V.flow([['🎯','what do they WANT?'],['🗣️','what do they say and do?'],['🔍','that shows WHY']]),'How to read a character: the want, then the clues in their words and actions, then the motive.')},
  ex:P(V.flow([['😨','Marco: afraid of the cellar'],['👧','his sister is scared'],['🤝','he takes her hand'],['💡','caring gave him courage']]),'Marco changes from scared to brave, and caring for his sister is what changed him. That change is the theme.')},
'r4.11d':{
  big:P(V.tiles([['⏪','Past','Yesterday I ran.'],['⏺️','Present','Today I run.'],['⏩','Future','Tomorrow I will run.']]),'One verb at three times. The time word in each sentence decides the tense.'),
  ways:{0:P(V.cols([{icon:'⏪',h:'Past',col:'#6fa8ff',lines:['yesterday','last week','in 1900']},{icon:'⏺️',h:'Present',col:'#5fd17a',lines:['now','every day','today']},{icon:'⏩',h:'Future',col:'#ff9a4a',lines:['tomorrow','next week','soon']}]),'Time clue words sorted by when. Find one in the sentence and you know the tense.'),
    1:C('A timeline from past to future. Find where the sentence happens on it, and the verb has to match that spot.'),
    2:P(V.table([['jump','jumped'],['chase','chased (just add -d)'],['storm','stormed']],['now','past']),'Regular verbs: the past is the same word with -ed on the end.'),
    3:P(V.table([['run','ran'],['begin','began'],['catch','caught'],['bring','brought'],['swim','swam'],['see','saw']],['now','past']),'Irregular verbs change the whole word. These are the ones to learn by heart.')},
  ex:P(V.flow([['🕰️','"Last night" = past'],['💨','blow → blew'],['✅','the wind blew']]),'Find the time clue, pick the tense, then use the right past form. Blow is irregular, so it is blew, not "blowed".')},
'r4.6':{
  big:P(V.flow([['📄','a clue in the text'],['🧠','what I already know'],['💡','my inference']],{syms:['+','=']}),'The inference recipe. A clue alone is not enough, and a guess without a clue is not enough either.'),
  ways:{0:C('The text clue and what you know, put together, point to the inference: rain is coming and Maya is not happy about it.'),
    1:P(V.cols([{icon:'📄',h:'It says',col:'#6fa8ff',lines:['"frowned at the dark sky"']},{icon:'🧠',h:'I say',col:'#ff9a4a',lines:['dark skies mean rain','frowning means unhappy']},{icon:'💡',h:'And so',col:'#5fd17a',lines:['rain is coming and Maya is not happy']}]),'Three columns: the quote, what you know, and the inference they add up to.'),
    2:P(V.cols([{icon:'✅',h:'Inference',col:'#5fd17a',lines:['you can point to a sentence that proves it']},{icon:'❌',h:'Just a guess',col:'#ff6b6f',lines:['no sentence backs it up']}]),'The difference between an inference and a guess is one thing: a proof sentence.'),
    3:P(V.bars([['Choice A',1,'#6fa8ff','1 clue'],['Choice B',3,'#5fd17a','3 clues'],['Choice C',0.05,'#ff6b6f','0 clues']]),'Count the clues for each answer. The one with the most proof from the text wins, even if the others could be true.')},
  ex:P(V.flow([['💡','streetlights went dark'],['🕯️','Mom lit candles, found the radio'],['🧠','people do that when the power is out'],['⚡','the power went out']]),'Two text clues plus what you know add up to the inference.')},
'r4.3':{
  big:P(V.tiles([['📖','Definition clue','the sentence tells you'],['↔️','Opposite clue','but, unlike, however'],['📋','Example clue','such as...'],['🧩','Word parts','un-, re-, -ful, -less']]),'Four tools for cracking a new word. Try them in this order.'),
  ways:{0:P(V.flow([['🧑‍🔬','meteorologist'],['📖','a scientist who studies weather']],{sym:'='}),'The commas wrap around the meaning. The sentence hands you the definition right after the word.'),
    1:P(V.cols([{icon:'🏙️',h:'the busy city',col:'#ffc83d',lines:['lots of people']},{icon:'🏚️',h:'the desolate town',col:'#6fa8ff',lines:['the opposite: empty']}]),'"Unlike" means the two sides are opposites. If the city is busy, desolate must mean empty.'),
    2:P(V.flow([['🪵','boards'],['🌿','branches'],['🪟','glass'],['🧹','debris']],{syms:['+','+','=']}),'The examples all are broken pieces of stuff, so that is what debris means.'),
    3:P(V.flow([['un-','not'],['predict','tell before'],['-able','able to be']],{sym:'+'}),'The word split into its parts. Put the meanings back together: not able to be predicted.')},
  ex:P(V.flow([['🌊','the creek water'],['⬇️','began to recede'],['🌉','back below the bridge by morning']]),'The clue after the word tells you the water went back down, so recede means to go back or move away.')},
's4.6':{
  big:P(V.flow([['🧲','iron filings'],['⏳','sand'],['🧂','salt'],['🥣','a mixture']],{syms:['+','+','=']}),'Three things mixed together. Each one keeps its own properties, which is how you get them apart again.'),
  ways:{0:P(V.tiles([['⚖️','mass'],['🧊','solid, liquid or gas?'],['🧲','magnetic?'],['🛟','sink or float?'],['💧','dissolves?'],['🔥','conducts heat or electricity?']]),'The property checklist as picture cards. Ask each one about any object.'),
    1:P(V.states(),'The dots are particles. In a solid they are packed in rows, in a liquid they slide around, and in a gas they spread far apart.'),
    2:C('Each tool pulls out one part of the mixture by using one of its properties.'),
    3:P(V.scale('100 g 💧 + 20 g 🧂','120 g salt water',{note:'balanced: no mass lost'}),'The scale stays level. The salt seems to disappear, but the mass is all still there: 100 g + 20 g = 120 g.')},
  ex:P(V.flow([['🧲','a magnet pulls out the iron'],['💧','add water, filter out the sand'],['☀️','evaporate the water, salt is left']]),'Three steps, each using a different property: magnetism, dissolving and evaporating.')},
's4.7':{
  big:P(V.forces([{dir:'L',n:6,t:'pull'},{dir:'R',n:16,t:'push'}],{icon:'📦',note:'the push is stronger, so the box moves right'}),'Arrows show forces. The longer arrow is the stronger force, and the box moves the way it points.'),
  ways:{0:P(V.row(V.forces([{dir:'L',n:10,t:'10'},{dir:'R',n:10,t:'10'}],{icon:'🪢',note:'balanced: no change'}),V.forces([{dir:'L',n:6,t:'6'},{dir:'R',n:16,t:'16'}],{icon:'🪢',note:'unbalanced: moves right'})),'Left: equal arrows, a tie, nothing changes. Right: one arrow is longer, so the object moves that way.'),
    1:P(V.bars([['carpet',4,'#ff9a4a'],['tile',9,'#6fa8ff']],{unit:' m'}),'How far a toy car might roll from the same ramp. Rough carpet makes more friction, so the car stops sooner.'),
    2:P(V.tiles([['🌍','gravity','pulls everything toward Earth, no touching'],['🧲','magnets','pull iron and steel, push or pull other magnets']]),'Two forces that work without touching anything.'),
    3:P(V.cols([{icon:'🎛️',h:'Change ONE thing',col:'#ffc83d',lines:['the surface']},{icon:'🔒',h:'Keep the same',col:'#6fa8ff',lines:['same car','same ramp height','same start']},{icon:'📏',h:'Measure',col:'#5fd17a',lines:['how far it rolls','repeat it']}]),'A fair test in three boxes: one change, everything else the same, and a measurement.')},
  ex:P(V.bars([['carpet',4,'#ff9a4a'],['wood',9,'#6fa8ff']],{unit:' m'}),'Same car, same ramp, different floor. The carpet bar is shorter because carpet makes more friction.')},
's4.8':{
  big:P(V.tiles([['🏃','motion'],['🔊','sound'],['🔥','heat'],['💡','light'],['⚡','electrical']]),'Five forms of energy. Energy can change from one of these to another, but it never just disappears.'),
  ways:{0:C('Follow the arrows: energy moves from one form into the next.'),
    1:P(V.row(V.circuit(true),V.circuit(false)),'Left: the loop is closed, so electricity flows and the bulb lights. Right: the switch opens a gap, so it stops.'),
    2:P(V.cols([{icon:'🥄',h:'Conductors',col:'#ffc83d',lines:['copper','foil','other metals','let electricity and heat move']},{icon:'🧤',h:'Insulators',col:'#6fa8ff',lines:['rubber','plastic','wood','glass','block it']}]),'Two teams of materials. A wire uses both: metal inside to carry it, plastic outside to keep it in.'),
    3:P(V.colm(V.wave('t',{amp:12,n:2,plain:1,label:'small, slow shake: quiet and low'}),V.wave('t',{amp:30,n:6,plain:1,label:'big, fast shake: loud and high'})),'Sound is shaking. Taller waves are louder, and waves packed closer together are higher pitched.')},
  ex:P(V.flow([['🔋','stored energy'],['⚡','electrical'],['💡🔥','light and heat']]),'A flashlight changes energy from one form to the next. None of it vanishes.')},
's4.10':{
  big:P(V.cols([{icon:'⛏️',h:'Weathering',col:'#ff9a4a',lines:['breaks rock into pieces']},{icon:'🚚',h:'Erosion',col:'#6fa8ff',lines:['moves the pieces']},{icon:'📥',h:'Deposition',col:'#5fd17a',lines:['drops them somewhere new']}]),'The three steps that change Earth\'s surface, always in this order.'),
  ways:{0:C('Break, move, drop: the three steps in order, from a rock to new land.'),
    1:P(V.tiles([['💧','water','rivers, rain, waves'],['💨','wind'],['🧊','ice','splits rock in cracks'],['⛰️','gravity','landslides'],['🌱','plants','roots crack rock']]),'Who does the work of weathering and erosion.'),
    2:P(V.cols([{icon:'🏜️',h:'Palo Duro Canyon',col:'#ff9a4a',lines:['the Red River carved it','erosion']},{icon:'🏖️',h:'Gulf beaches',col:'#6fa8ff',lines:['waves move the sand','erosion and deposition']},{icon:'🌾',h:'Near the coast',col:'#5fd17a',lines:['slow rivers drop rich soil','deposition']}]),'All three steps happen right here in Texas.'),
    3:P(V.cols([{icon:'🟫',h:'Bare hill',col:'#ff6b6f',lines:['rain washes the soil away']},{icon:'🌿',h:'Grassy hill',col:'#5fd17a',lines:['roots hold the soil in place']}]),'Same rain, two hills. Plants slow erosion down.')},
  ex:P(V.flow([['⛰️','the river carries sand'],['🌊','it slows down at the ocean'],['🏝️','it drops the sand: a delta']]),'The last box is deposition: the river drops what it carried and builds new land.')},
's4.9':{
  big:P(V.tiles([['🌍','Earth spins','day and night, once a day'],['🌙','Moon orbits Earth','phases, about 29½ days'],['☀️','Sun moves across the sky','shadows change all day']]),'Three motions, three patterns you can predict.'),
  ways:{0:P(V.shadows(),'The Sun moves from east to west across the sky. A shadow always points away from the Sun, so it is long in the morning and evening and short at noon.'),
    1:P(V.moonOrbit(),'The Sun is on the left. Every Moon in the circle is lit on the side facing the Sun. From Earth we see different amounts of that lit half.'),
    2:P(V.moon(),'The eight phases in order, left to right. The lit part grows (waxing) to full, then shrinks (waning) back to new.'),
    3:P(V.table([['Day 4','🌒','waxing crescent'],['Day 7','🌓','first quarter'],['Day 11','🌔','waxing gibbous'],['Day 15','🌕','full']],['Day','Moon','Phase']),'A Moon log. Write it down for a couple of weeks and the pattern shows: the lit part grows every night.')},
  ex:P(V.flow([['🌓','first quarter tonight'],['⏳','about a week'],['🌕','about full']]),'First quarter to full is about a quarter of the 29½-day cycle, so about 7 days.')},
's4.10c':{
  big:P(V.cols([{icon:'🌦️',h:'Weather',col:'#6fa8ff',lines:['what the air is doing TODAY','"95°F and sunny"']},{icon:'📅',h:'Climate',col:'#ff9a4a',lines:['the USUAL pattern over many years','"Houston summers are hot and humid"']}]),'Weather is one day. Climate is the pattern of many years.'),
  ways:{0:P(V.bars([['January',63],['April',80],['July',94],['October',82]],{unit:'°F',max:100}),'Houston\'s usual high temperature in four months (about). That pattern is climate. Today\'s actual temperature is weather.'),
    1:P(V.flow([['💧','moisture'],['🔥','unstable air'],['⬆️','lift'],['⛈️','thunderstorm']],{syms:['+','+','=']}),'The three storm ingredients. Take any one away and the storm can\'t form.'),
    2:C('Each tool measures one thing about the air.'),
    3:P(V.cycle([['☀️','evaporation'],['☁️','condensation'],['🌧️','precipitation'],['🌊','collection']]),'The water cycle goes around and around. The Sun powers it, and storms are this loop running at full speed.')},
  ex:P(V.flow([['🌊','warm, humid Gulf air'],['🥶','a cold front pushes it up'],['☁️','it rises, cools, clouds build'],['⛈️','thunderstorms']]),'All three ingredients show up: moisture from the Gulf, warm rising air, and the front as the lift.')},
's4.12':{
  big:P(V.flow([['☀️','Sun'],['🌱','producer: makes food'],['🐇','consumer: eats'],['🍄','decomposer: recycles']]),'Energy flows left to right, starting with the Sun.'),
  ways:{0:C('Every arrow points from the food to the eater. It shows where the energy goes.'),
    1:P(V.web([['g','🌾','grass',60,150,'#5fd17a'],['r','🐇','rabbit',170,70],['h','🦗','grasshopper',170,220],['f','🐸','frog',280,220],['s','🐍','snake',330,130],['k','🦅','hawk',280,40]],[['g','r'],['g','h'],['h','f'],['f','s'],['r','s'],['r','k'],['s','k']],{w:400,h:270}),'A food web: many food chains tangled together. Rabbits are food for snakes AND hawks, so two arrows leave the rabbit.'),
    2:P(V.flow([['🐇❌','rabbits disappear'],['🦊⬇️','foxes have less food'],['🌾⬆️','grass grows more']]),'Pull one animal out and the change ripples through the web.'),
    3:P(V.stack([['Today: dry land in West Texas','#c08a52'],['Older rock: sea shell fossils 🐚','#9fd3ff','a shallow sea'],['Even older rock','#6b7b8a']]),'Rock layers, newest on top. Sea shell fossils deep down show the land was once under a shallow sea.')},
  ex:P(V.flow([['🌾','grass: producer'],['🦗','grasshopper'],['🐸','frog'],['🐍','snake'],['🦅','hawk']]),'Only the grass makes its own food from sunlight. Everything after the first arrow is a consumer.')},
's4.13':{
  big:P(V.tiles([['☀️','light'],['💧','water'],['💨','air'],['🪴','nutrients']]),'The four things a plant needs. Each plant part is built to get one of them.'),
  ways:{0:C('Each part of the plant and the job it does.'),
    1:P(V.cols([{icon:'🌞',h:'Pot in the light',col:'#5fd17a',lines:['green','strong']},{icon:'🌑',h:'Pot in the dark',col:'#ff6b6f',lines:['pale','weak and floppy']}]),'Two pots grown the same way, except for light. Only the light changed, so light caused the difference.'),
    2:P(V.cycle([['🌰','seed'],['🌱','sprout'],['🪴','young plant'],['🌼','flower'],['🍎','fruit with seeds']]),'A plant\'s life cycle goes around in a loop: the fruit\'s seeds start it over.'),
    3:P(V.tiles([['🦅','hawk','sharp eyes, talons: hunting'],['🦆','duck','webbed feet: swimming'],['🛡️','armadillo','armor: protection']]),'The shape of each part tells you its job.')},
  ex:P(V.flow([['🌑','no light'],['🍃','leaves can\'t make food'],['🥀','tall, pale and floppy']]),'Cause and effect inside a plant: no light means the leaves can\'t do their job.')},
'ss4.6':{
  big:P(V.profile([{t:'Mountains',t2:'and Basins',col:'#c08a52',h:1,icon:'🏔️'},{t:'Great',t2:'Plains',col:'#e0c068',h:0.7,icon:'🌾'},{t:'North Central',t2:'Plains',col:'#9bcf6a',h:0.45,icon:'🐄'},{t:'Coastal',t2:'Plains',col:'#5fd17a',h:0.15,icon:'🌧️'}]),'Texas from the side, west on the left. The land climbs from the Gulf up to the mountains, and gets drier the farther west you go.'),
  ways:{0:C('Starting at the Gulf and moving west, the land gets higher and drier.'),
    1:P(V.cols([{icon:'🌧️',h:'Coastal Plains',col:'#5fd17a',lines:['flat, rainy','Houston, Katy','oil, rice']},{icon:'🐄',h:'North Central Plains',col:'#9bcf6a',lines:['rolling prairies','Dallas–Fort Worth','cattle']},{icon:'🌾',h:'Great Plains',col:'#e0c068',lines:['high, flat land','the Panhandle','wheat, Palo Duro Canyon']},{icon:'🏔️',h:'Mountains and Basins',col:'#c08a52',lines:['desert, mountains','El Paso','Big Bend']}]),'One card for each region, with its land, a city and what it\'s known for.'),
    2:P(V.bars([['East Texas',50,'#5fd17a','over 50 inches'],['far West Texas',9,'#c08a52','under 10 inches']],{max:60}),'Rain in a year. East Texas gets more than five times as much rain as far West Texas: forests in the east, desert in the west.'),
    3:P(V.tiles([['🏠','Katy','Coastal Plains'],['🟰','flat land'],['💦','humid Gulf air'],['🌀','hurricanes and floods']]),'Where you live, and what comes with it.')},
  ex:P(V.flow([['🏔️','mountains'],['☀️','little rain'],['🏙️','El Paso'],['📍','Mountains and Basins']],{syms:['+','+','=']}),'Three clues, one region. El Paso alone is enough to give it away.')},
'ss4.7':{
  big:P(V.tiles([['💧','water'],['🌾','good land'],['☀️','a livable climate'],['⛏️','resources'],['🚢','travel and trade']]),'What people need from a place before they settle there.'),
  ways:{0:P(V.table([['San Antonio','San Antonio River'],['Austin','Colorado River'],['Houston','Buffalo Bayou'],['Galveston','Gulf of Mexico']],['City','Water']),'Each big Texas city and the water it grew next to.'),
    1:P(V.cols([{icon:'👉',h:'Push (makes people leave)',col:'#ff6b6f',lines:['drought','war','floods','no work']},{icon:'🧲',h:'Pull (draws people in)',col:'#5fd17a',lines:['cheap farmland','jobs','oil','a port']}]),'People move when the pulls are stronger than the pushes.'),
    2:P(V.cols([{icon:'🏠',h:'Adapt to the land',col:'#6fa8ff',lines:['air conditioning','raised houses in flood zones']},{icon:'🏗️',h:'Change the land',col:'#ff9a4a',lines:['dams and reservoirs','the Galveston seawall','irrigation in West Texas']}]),'Two ways people deal with a place: change how they live, or change the land itself.'),
    3:P(V.flow([['🛢️','oil at Spindletop, 1901'],['🏗️','jobs'],['👥','people rush in'],['🏙️','Beaumont booms']]),'A resource sets off a chain: jobs pull people, and a small town grows overnight.')},
  ex:P(V.hub(['🏙️','Houston grew'],[['💧','water access'],['🛢️','oil'],['🚢','the port']]),'Three pulls in one place. Together they drew people and businesses to Houston.')},
'ss4.map':{
  big:P(V.tiles([['🧭','compass rose','direction'],['🔑','legend','what symbols mean'],['📏','scale','distance'],['#️⃣','grid','finding a place']]),'The four tools on almost every map.'),
  ways:{0:P(V.compass(),'North is at the top. Clockwise: North, East, South, West (Never Eat Soggy Waffles). The in-between directions mix two names.'),
    1:P(V.fronts(),'A weather map legend: blue with triangles is a cold front, red with half circles is a warm front, H is high pressure and L is low pressure.'),
    2:P(V.numline({min:0,max:150,step:50,label:v=>v+' mi',jumps:[{a:0,b:50,t:'1 in'},{a:50,b:100,t:'1 in'},{a:100,b:150,t:'1 in'}]}),'Each inch on the map stands for 50 miles. Three inches is three jumps: 50 + 50 + 50 = 150 miles.'),
    3:P(V.board(5,5,'B4'),'Letters across the top, numbers down the side. B4 is column B, row 4: where they meet.')},
  ex:P(V.flow([['🏙️','Houston: bottom right'],['↖️','up and to the left'],['🧭','up = north, left = west'],['🌾','northwest to Amarillo']]),'Up on a map is north and left is west, so up-and-left is northwest.')}
};
const S=(art,cap)=>({art,cap}),Y='#ffc83d',G='#5fd17a',B='#6fa8ff',O='#ff9a4a',R='#ff6b6f',D='#7c8fa3';
const AM=(a,b,k)=>V.colm(V.hops(a,b,k,{list:k>0}),V.area(a,b,k));
const STEPS={
'm4.2':[
  S(V.math([[{t:'4',dim:1},{t:'7',bx:Y,c:Y,sub:'thousands'},',',{t:'3',dim:1},{t:'8',dim:1},{t:'2',dim:1}]],{s:34}),'The 7 is in the thousands place, so it is the digit we round. It means 7,000.'),
  S(V.math([['4',{t:'7',c:Y,bx:Y},',',{t:'3',c:B,bx:B,sub:'next door'},{t:'8',dim:1},{t:'2',dim:1}]],{s:34,links:[{a:[0,1],b:[0,3],t:'look next door',c:B}]}),'Look one place to the right of the 7. That digit, 3, decides what happens.'),
  S(V.colm(V.math([['4',{t:'7',c:Y,bx:Y},',',{t:'3',c:B,bx:B},'8','2']],{s:30}),V.numline({min:0,max:9,step:1,every:1,marks:[{v:3,t:'3',col:B}],jumps:[{a:0,b:4,t:'0 to 4: stay',col:G},{a:5,b:9,t:'5 to 9: go up',col:R}]})),'Digits 0 to 4 keep the rounding digit the same. 3 is in the green part, so the 7 stays a 7.'),
  S(V.math([['4',{t:'7',c:Y,bx:Y},',',{t:'3',dim:1},{t:'8',dim:1},{t:'2',dim:1}],['4',{t:'7',c:Y},',',{t:'0',c:G},{t:'0',c:G},{t:'0',c:G}]],{s:30,links:[{a:[0,3],b:[1,3],c:G},{a:[0,4],b:[1,4],c:G},{a:[0,5],b:[1,5],c:G}]}),'Every digit after the 7 turns into 0. 47,382 rounds to 47,000.')],
'm4.4f':[
  S(V.colm(V.math([['6','×',{t:'8',c:Y,bx:Y}],['6','×','(',{t:'5',c:B},'+',{t:'3',c:O},')']],{links:[{a:[0,2],b:[1,3],c:B},{a:[0,2],b:[1,5],c:O}]}),V.grid(6,8,{split:[5],top:'5 + 3',side:'6'})),'The 8 breaks into 5 and 3, two facts that are easy. The grid is 6 rows of 8, cut after 5 columns.'),
  S(V.colm(V.math([[{t:'6',c:Y,bx:Y},'×','(',{t:'5',c:B,bx:Y},'+',{t:'3',dim:1},')'],[{t:'30',c:B}]],{links:[{a:[0,0],b:[0,3],t:'6 × 5',side:'up'},{a:[0,3],b:[1,0],c:B}]}),V.grid(6,5,{col:B,side:'6',top:'5',under:'6 rows of 5 = 30'})),'The 6 multiplies the 5 first: the blue part is 6 rows of 5, which is 30.'),
  S(V.colm(V.math([[{t:'6',c:Y,bx:Y},'×','(',{t:'5',dim:1},'+',{t:'3',c:O,bx:Y},')'],[{t:'30',c:B},'+',{t:'18',c:O}]],{links:[{a:[0,0],b:[0,5],t:'6 × 3',side:'up'},{a:[0,5],b:[1,2],c:O}]}),V.grid(6,3,{col:O,side:'6',top:'3',under:'6 rows of 3 = 18'})),'Then the 6 hops to the 3: the orange part is 6 rows of 3, which is 18.'),
  S(V.colm(V.math([[{t:'30',c:B},'+',{t:'18',c:O}],[{t:'48',c:G,bx:G}]],{links:[{a:[0,0],b:[1,0],c:B},{a:[0,2],b:[1,0],c:O}]}),V.grid(6,8,{split:[5],top:'5 + 3 = 8',side:'6',under:'30 + 18 = 48'})),'The two parts were one rectangle all along. Put them back together: 30 + 18 = 48 squares, so 6 × 8 = 48.')],
'm4.4d':[
  S(V.area([20,3],[10,4],'whole'),'This is what the area model means. 23 × 14 is a rectangle 23 wide and 14 tall. Everything inside it is the answer. 23 × 14 is too hard to do in one bite, so we cut it up.'),
  S(V.colm(V.hops([20,3],[10,4],0),V.area([20,3],[10,4],'split')),'23 is cut into 20 (blue) and 3. 14 is cut into 10 (orange) and 4. Two cuts make 4 boxes, and each box is one easy multiplication. The ? boxes are still empty.'),
  S(AM([20,3],[10,4],1),'The yellow arrow is the first hop: 20 multiplies 10. In the rectangle, the 20 column and the 10 row meet in the top-left box, so 200 goes there.'),
  S(AM([20,3],[10,4],2),'The 20 hops again, to the 4. Same column, next row down: 20 × 4 = 80 fills the bottom-left box. The gray arrow is the hop we already did.'),
  S(AM([20,3],[10,4],3),'Now the 3 takes its turn and hops to the 10. Its box is where the 3 column meets the 10 row: 30.'),
  S(AM([20,3],[10,4],4),'The last hop: 3 times 4 is 12, in the small bottom-right box. 2 pieces × 2 pieces = 4 hops, and that is why there are 4 boxes.'),
  S(V.colm(V.hops([20,3],[10,4],4,{list:false,done:1}),V.area([20,3],[10,4],'add')),'All four hops, and the four boxes they made. Each number in the sum has the same color as its box. Together the boxes are the whole rectangle, so 200 + 80 + 30 + 12 = 322.')],
'm4.4e':[
  S(V.longdiv(57,5,1),'Start with the tens. 57 has 5 tens. 5 tens split into 5 groups is 1 ten each, so a 1 goes on top, over the tens.'),
  S(V.longdiv(57,5,2),'Multiply the 1 by the 5 and write 5 under the tens. Subtract: 5 − 5 = 0 tens left over.'),
  S(V.longdiv(57,5,3),'The arrow brings the 7 down. 7 split into 5 groups is 1 each, with 2 left over. That 2 is the remainder.'),
  S(V.longdiv(57,5,4),'The answer on top is 11, with 2 left over. Check by going backward: 11 × 5 = 55, plus 2 is 57, the number we started with.')],
'm4.4h':[
  S(V.passage('The chase truck drives 58 miles each hour. '+V.hl('How far does it go in 6 hours?',Y,'the question')),'The question comes first. "How far" means total miles.'),
  S(V.barmodel(6,'58 mi','6 hours, ? miles in all'),'Six boxes, one for each hour, and every box is 58 miles. The whole bar is the total we want.'),
  S(V.colm(V.flow([['📦','equal groups'],['🤝','put together'],['✖️','multiply']],{syms:['+','=']}),V.math([['58','×','6']],{s:28})),'Equal groups put together is multiplication: 6 groups of 58 is 58 × 6.'),
  S(V.math([['(',{t:'50',c:B},'+',{t:'8',c:O},')','×',{t:'6',c:Y,bx:Y}],[{t:'300',c:B},'+',{t:'48',c:O},'=',{t:'348',c:G,bx:G}]],{links:[{a:[0,6],b:[0,1],t:'50 × 6',side:'up',h:10},{a:[0,6],b:[0,3],t:'8 × 6',side:'down',c:O},{a:[0,1],b:[1,0],c:B,dx:-8},{a:[0,3],b:[1,2],c:O}]}),'58 breaks into 50 and 8. The 6 multiplies both pieces: 300 and 48. Add them: 348.'),
  S(V.numline({min:320,max:380,step:10,every:10,marks:[{v:348,t:'348',col:G},{v:360,t:'≈ 360',col:Y}]}),'Round 58 to 60: 60 × 6 = 360. 348 is close to 360 on the line, so the answer makes sense.')],
'm4.3':[
  S(V.colm(V.frac(3,4,{label:'3/4',w:240}),V.frac(5,8,{label:'5/8',w:240,col:B})),'Fourths and eighths are different-size pieces, so counting pieces would not be fair yet.'),
  S(V.colm(V.math([[{t:'3',c:O},'/',{t:'4',c:O}],[{t:'6',c:G},'/',{t:'8',c:G}]],{links:[{a:[0,0],b:[1,0],t:'× 2',dx:-8},{a:[0,2],b:[1,2],t:'× 2'}]}),V.frac(3,4,{label:'3/4',w:240}),V.frac(6,8,{label:'6/8',w:240})),'Cut every fourth in half. 4 pieces become 8, and 3 shaded become 6. Times 2 on top AND bottom keeps it the same amount.'),
  S(V.colm(V.frac(6,8,{label:'6/8',w:240}),V.frac(5,8,{label:'5/8',w:240,col:B})),'Now both bars are cut into eighths: same size pieces, so we can just count them.'),
  S(V.colm(V.frac(6,8,{label:'6/8',w:240}),V.frac(5,8,{label:'5/8',w:240,col:B}),V.math([[{t:'6',c:G,bx:G},'&gt;','5']],{s:24})),'6 orange pieces beat 5 blue pieces. 6/8 is the same as 3/4, so 3/4 inch is more rain.')],
'm4.5':[
  S(V.grid(4,9,{top:'9 ft',side:'4 ft',under:'4 rows of 9 = 36 squares'}),'Area is the inside. 4 rows of 9 squares, so 9 × 4 = 36 square feet.'),
  S(V.rect('9 ft','4 ft',{walk:true,note:'9 + 4 + 9 + 4'}),'Perimeter is the walk around the edge. Every side gets counted: two 9s and two 4s.'),
  S(V.math([[{t:'9',c:Y},'+',{t:'4',c:O},'+',{t:'9',c:Y},'+',{t:'4',c:O}],[{t:'13',c:Y},'+',{t:'13',c:O}],[{t:'26 ft',c:G,bx:G}]],{links:[{a:[0,0],b:[1,0]},{a:[0,2],b:[1,0]},{a:[0,4],b:[1,2],c:O},{a:[0,6],b:[1,2],c:O},{a:[1,0],b:[2,0],c:G},{a:[1,2],b:[2,0],c:G}]}),'Pair up the sides: 9 + 4 = 13 for half the fence, twice is 26 feet. Area 36 square feet is the inside; perimeter 26 feet is the edge.')]
};
const WALK={
'm4.4d':{
  0:[{t:'Draw the rectangle: 34 across the top, 26 down the side. Its area is 34 × 26.',art:V.area([30,4],[20,6],'whole'),cap:'One big rectangle. We do not know what is inside yet. That is the question.'},
     {t:'Split by place value: 34 = 30 + 4 across the top and 26 = 20 + 6 down the side. Now there are 4 boxes.',art:V.area([30,4],[20,6],'split'),cap:'Two cuts on the top and side make four smaller boxes. Each one is easy to multiply.'},
     {t:'The 30 column meets the 20 row: 30 × 20 = 600.',art:V.area([30,4],[20,6],1),cap:'The yellow arrows come from the two pieces that make this box: 30 on top, 20 on the side.'},
     {t:'Same column, next row: 30 × 6 = 180.',art:V.area([30,4],[20,6],2),cap:'The 30 is still on top. Now it meets the 6.'},
     {t:'Now the 4 column: 4 × 20 = 80.',art:V.area([30,4],[20,6],3),cap:'The second piece of 34 starts its turn with the 20.'},
     {t:'Last box: 4 × 6 = 24.',art:V.area([30,4],[20,6],4),cap:'Every box is full. Each piece of 34 met each piece of 26.'},
     {t:'Add every box: 600 + 180 + 80 + 24 = 884.',art:V.area([30,4],[20,6],'add'),cap:'Each number in the sum is the same color as its box. The four boxes ARE the big rectangle, so their sum is 34 × 26 = 884.'}],
  1:[{t:'Write each number as its pieces: (30 + 4) × (20 + 6).',art:V.hops([30,4],[20,6],0),cap:'Blue pieces come from 34, orange pieces come from 26.'},
     {t:'The 30 hops to the 20: 600.',art:V.hops([30,4],[20,6],1),cap:'One hop is one multiplication. Write its answer on the list.'},
     {t:'The 30 hops to the 6: 180.',art:V.hops([30,4],[20,6],2),cap:'The 30 has now met both pieces of 26.'},
     {t:'The 4 hops to the 20: 80.',art:V.hops([30,4],[20,6],3),cap:'Now the 4 makes its hops, drawn underneath.'},
     {t:'The 4 hops to the 6: 24. Add the list: 884.',art:V.hops([30,4],[20,6],4),cap:'Four hops, four partial products, one total. It is the same four boxes as the area model, written as a list.'}]},
'm4.4e':{
  2:[{t:'92 − 40 = 52. That took away 10 groups of 4.',art:V.math([[{t:'92'},'−',{t:'40',c:B,sub:'10 groups'}],['52']],{links:[{a:[0,0],b:[1,0]}]}),cap:'Take away a big, easy chunk first: 10 groups of 4 is 40.'},
     {t:'52 − 40 = 12. That is 10 more groups.',art:V.math([['52','−',{t:'40',c:B,sub:'10 more'}],['12']],{links:[{a:[0,0],b:[1,0]}]}),cap:'Another chunk of 10 groups. 12 is left.'},
     {t:'12 − 12 = 0. That is 3 more groups.',art:V.math([['12','−',{t:'12',c:O,sub:'3 groups'}],['0']],{links:[{a:[0,0],b:[1,0]}]}),cap:'3 groups of 4 is exactly 12. Nothing is left.'},
     {t:'Add up the groups: 10 + 10 + 3 = 23.',art:V.math([[{t:'10',c:B},'+',{t:'10',c:B},'+',{t:'3',c:O}],[{t:'23',c:G,bx:G}]],{links:[{a:[0,0],b:[1,0],c:B},{a:[0,2],b:[1,0],c:B},{a:[0,4],b:[1,0],c:O}]}),cap:'Count every group you took away. 92 ÷ 4 = 23.'}]},
'm4.4f':{
  3:[{t:'7 × 8 is hard. Break the 8 into 5 + 3.',art:V.grid(7,8,{split:[5],top:'5 + 3',side:'7'}),cap:'The same 7 by 8 rectangle, cut after 5 columns.'},
     {t:'7 × 5 = 35 (the blue part).',art:V.grid(7,5,{col:B,top:'5',side:'7',under:'7 × 5 = 35'}),cap:'The blue part alone: 7 rows of 5.'},
     {t:'7 × 3 = 21 (the orange part).',art:V.grid(7,3,{col:O,top:'3',side:'7',under:'7 × 3 = 21'}),cap:'The orange part alone: 7 rows of 3.'},
     {t:'Put them back together: 35 + 21 = 56.',art:V.grid(7,8,{split:[5],top:'5 + 3 = 8',side:'7',under:'35 + 21 = 56'}),cap:'Two easy facts make the hard one: 7 × 8 = 56.'}]}
};
const GAL='Galveston had no seawall in 1900. When the hurricane came, the ocean rushed over the island. After the storm, the city built a 17-foot wall and raised the whole town.';
const rd=(text,marks,items,end,caps)=>V.chainSteps(items,{end,caps,top:k=>V.read(text,marks,k)});
Object.assign(STEPS,{
'r4.9d':rd(GAL,[['After the storm',0,'signal',B],['the city built a 17-foot wall',1,'effect',O],['had no seawall',2,'cause',G],['the ocean rushed over the island',2,'cause',G]],
  [['⏱️','"After the storm" = order'],['🧱','effect: they built the wall'],['🌊','cause: the island flooded']],['✅','the 1900 hurricane flooded it'],
  ['The blue words are a signal: "After the storm" tells you something happened because of the storm.','The orange words are the effect, what the city did. Now we look back for WHY.','The green words are the cause. No wall, so the ocean rushed over the island, so they built the wall.']),
'r4.8':V.chainSteps([['😨','problem: afraid, tornado coming'],['🔄','change: scared → helping'],['❤️','why: he cares about his sister'],['💡','make it a life lesson']],{end:['🏆','caring gives courage'],
  top:k=>V.read('Marco is afraid of the dark storm cellar. When his little sister is scared during a tornado warning, he takes her hand, leads her down and tells her a joke.',[['afraid of the dark storm cellar',0,'problem',R],['takes her hand, leads her down',1,'change',B],['his little sister is scared',2,'why',G]],k),
  caps:['Red marks the problem: Marco is afraid, and he has to go down anyway.','Blue marks the change: the scared boy becomes the one who helps.','Green marks what caused the change: his sister needed him.','Turn "caring made him brave" into a sentence anyone could use. That sentence is the theme.']}),
'r4.11d':V.chainSteps([['🕰️','"Last night" = past'],['🤔','"blowed"? sounds wrong'],['📖','blow → blew']],{end:['✅','the wind blew'],
  top:k=>k<2?V.read('Last night the wind ___ the trash cans down the street.',[['Last night',0,'time clue',B]],k):V.table([['blow','blew'],['grow','grew'],['throw','threw']],['now','past']),
  caps:['"Last night" already happened, so the verb must be past tense.','Regular verbs add -ed. "Blowed" sounds wrong, so blow is irregular: it changes the whole word.','Blow follows the same pattern as grow and throw: the "ow" turns into "ew". The past of blow is blew.']}),
'r4.6':V.chainSteps([['💡','clue: lights went dark'],['🕯️','clue: candles and a radio'],['🧠','I know: that means no power'],['📌','proof sentence']],{end:['⚡','the power went out'],syms:['+','+','→'],
  top:k=>V.read('The streetlights flickered, then went dark. Mom lit three candles and found the radio.',[['went dark',0,'clue 1',B],['lit three candles and found the radio',1,'clue 2',O],['The streetlights flickered, then went dark.',3,'proof',G]],k),
  caps:['Clue 1 from the text: the lights went out.','Clue 2: candles for light and a radio for news. People only need those when something is wrong.','Now add what you already know: candles and a battery radio are what families use when the power is out.','Point to the sentence that proves it. That is what makes it an inference and not a guess.']}),
'r4.3':V.chainSteps([['👀','look around the word'],['⬇️','the water went back down'],['🔁','swap it in: it works']],{end:['📖','recede = go back'],
  top:k=>V.read('The water in the creek began to recede; by morning it was back below the bridge.',[['recede',0,'new word',Y],['by morning it was back below the bridge',0,'clue',B],['back below',1,'meaning',G]],k),
  caps:['The new word is yellow. The blue words right after it are the clue.','"Back below the bridge" means the water went down to where it was before.','Put "go back down" where recede was. If the sentence still makes sense, your meaning is right.']}),
's4.6':V.chainSteps([['🧲','magnet pulls out the iron'],['💧','add water: salt dissolves'],['🫗','filter: sand stays behind'],['☀️','evaporate: salt is left']],{end:['✅','iron, sand and salt apart'],
  top:k=>V.tiles([['⚙️','iron',k>=0?'out with the magnet':'',k>=0?G:''],['🏖️','sand',k>=2?'caught in the filter':'still mixed',k>=2?G:''],['🧂','salt',k>=3?'left when water dries':k>=1?'hiding in the water':'still mixed',k>=3?G:k>=1?B:'']]),
  caps:['Iron is the only magnetic thing in the mix, so a magnet pulls it out. Its tile turns green: done.','Salt dissolves in water; sand does not. The salt is now hiding in the water (blue).','A filter lets water through but catches the sand. Sand is done.','The water evaporates and the salt is left behind. Every part is separated.']}),
's4.7':V.chainSteps([['⚖️','same car, same ramp: fair test'],['🧶','carpet is rougher'],['🛑','rough = more friction']],{end:['✅','carpet stopped it sooner'],
  top:k=>V.bars([['carpet',4,R],['wood',9,G]],{max:10,unit:' m'}),
  caps:['Only one thing changed, the floor. So the floor must explain the difference.','The red bar (carpet) is much shorter than the green bar (wood). Carpet has bumps and fibers; wood is smooth.','Rough surfaces grab the wheels and slow the car down sooner, so it rolls only 4 m.']}),
's4.8':V.chainSteps([['🔋','stored (chemical) energy'],['⚡','electrical energy'],['💡','light and some heat']],{end:['✅','stored → electrical → light'],
  top:k=>V.circuit(true),caps:['The energy starts stored inside the battery.','When the switch closes, the energy moves through the wires as electricity: follow the loop.','The bulb changes it into light, and a little heat. Touch an old bulb and it is warm.']}),
's4.10':V.chainSteps([['🪨','weathering: rock breaks into sand'],['🌊','erosion: the river carries it'],['🏝️','deposition: water slows and drops it']],{end:['✅','dropping = deposition (a delta)'],
  top:k=>V.flow([['⛰️','hills'],['🏞️','river'],['🌊','ocean']].map((z,i)=>[z[0],i===k?'<b>'+z[1]+'</b>':z[1]])),
  caps:['Step 1 happens up in the hills: rock cracks into tiny pieces.','Step 2: moving water carries the pieces downhill.','Step 3: at the ocean the water slows down and drops what it carried. That is deposition, and the new land is a delta.']}),
's4.9':V.chainSteps([['🌓','first quarter: halfway to full'],['🌔','waxing gibbous: still growing'],['🌕','about a week later']],{end:['✅','about a full Moon'],
  caps:['First quarter is the half Moon on the way from new to full.','The lit part keeps growing (waxing). Gibbous means more than half.','A quarter of the 4-week cycle is about one week, so a week after first quarter it is full.']}),
's4.10c':V.chainSteps([['💧','humid air = moisture'],['🔥','warm air = unstable'],['⬆️','cold front pushes it up = lift']],{end:['⛈️','thunderstorms likely'],syms:['+','+'],endSym:'=',
  top:k=>k===2?V.fronts():'',caps:['Ingredient 1: Gulf air carries lots of water vapor.','Ingredient 2: warm air wants to rise.','Ingredient 3: the cold front shoves under the warm air and lifts it. All three ingredients are there.']}),
's4.12':V.chainSteps([['🌱','grass makes its own food'],['🍽️','eaters = consumers'],['🦅','hawk: top, nothing eats it']],{end:['✅','grass = producer, the rest = consumers'],
  top:k=>V.flow([['🌱',k>=0?'<b>producer</b>':'grass'],['🦗',k>=1?'consumer':'grasshopper'],['🐸',k>=1?'consumer':'frog'],['🐍',k>=1?'consumer':'snake'],['🦅',k>=2?'top consumer':'hawk']]),
  caps:['The arrows show who gets eaten by whom. Grass is first because it makes food from sunlight.','Every animal after the grass eats something, so each is a consumer.','The hawk is at the end of the arrows: nothing in this chain eats it.']}),
's4.13':V.chainSteps([['🥀','pale = not enough food'],['🍃','leaves make the food'],['🌑','no light = no food']],{end:['✅','the leaves need light'],
  caps:['Healthy leaves are green because they are busy making food. Pale means something is wrong.','Leaves are the plant\'s food factory, and sunlight is their power.','In a dark closet the factory has no power, so the plant stretches toward any light and goes pale.']}),
'ss4.6':V.chainSteps([['⛰️','mountains and desert = far west'],['📍','El Paso: western tip']],{end:['✅','Mountains and Basins'],
  caps:['Mountains and very little rain only happen in the far west of Texas.','El Paso sits at the far western tip. Both clues point to the same region.']}),
'ss4.7':V.chainSteps([['🌊','water: Buffalo Bayou to the Gulf'],['🛢️','resources: oil nearby'],['🚢','trade: the Ship Channel port']],{end:['🏙️','people and jobs came'],syms:['+','+'],
  caps:['Reason 1: water connected Houston to the sea.','Reason 2: oil was found nearby, which brought jobs.','Reason 3: the Ship Channel made Houston a giant port. All three pulled people in.']}),
'ss4.map':V.chainSteps([['⬆️','top of the map = north'],['↖️','Amarillo: up and left'],['🧭','up = north, left = west']],{end:['✅','northwest'],
  top:k=>{let b='<svg width="340" height="230" viewBox="0 0 340 230" role="img" aria-label="Map: Houston to Amarillo" font-family="system-ui,sans-serif"><defs><marker id="mh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffc83d"/></marker></defs><rect x="20" y="20" width="300" height="190" rx="10" fill="#16324a" stroke="#5a7792" stroke-width="2"/>'
    +'<text x="170" y="16" fill="'+Y+'" font-size="14" font-weight="700" text-anchor="middle">N (top)</text><circle cx="110" cy="50" r="7" fill="'+B+'"/><text x="110" y="78" fill="'+B+'" font-size="14" font-weight="700" text-anchor="middle">Amarillo</text><circle cx="270" cy="180" r="7" fill="'+R+'"/><text x="258" y="200" fill="'+R+'" font-size="14" font-weight="700" text-anchor="end">Houston</text>';
    if(k>=1)b+='<path d="M264 174L118 56" stroke="#ffc83d" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#mh)"/>';
    if(k>=2)b+='<path d="M270 180V56" stroke="'+G+'" stroke-width="2.5" marker-end="url(#mh)"/><text x="278" y="112" fill="'+G+'" font-size="13" font-weight="700">up =</text><text x="278" y="128" fill="'+G+'" font-size="13" font-weight="700">north</text><path d="M270 50H122" stroke="'+O+'" stroke-width="2.5" marker-end="url(#mh)"/><text x="196" y="42" fill="'+O+'" font-size="13" font-weight="700" text-anchor="middle">left = west</text>';
    return b+'</svg>'},caps:['Maps put north at the top. The compass rose shows it.','From Houston (red dot), the dashed arrow to Amarillo (blue dot) goes up and to the left.','Split the trip into its two parts: the green arrow goes up (north) and the orange arrow goes left (west). Together: northwest.']})
});
for(const k in STEPS){if(!ART[k])ART[k]={};ART[k].ex=Object.assign({},ART[k].ex,{steps:STEPS[k]})}
for(const k in WALK){if(!ART[k])ART[k]={};ART[k].ways=ART[k].ways||{};for(const i in WALK[k])ART[k].ways[i]=Object.assign({},ART[k].ways[i],{walk:WALK[k][i]})}
V.merge(window.HQ_LESSONS,ART);
window.HQ_LESSON_ART=ART;
})();
