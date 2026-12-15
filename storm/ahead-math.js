window.HQ_AHEAD_MATH_MISSIONS = [
  {id:'mDec',   sub:'math', teks:'m4.2e', kind:'sci', bank:'mDec',   name:'Rain Gauge Hundredths', blurb:'Read, compare, add and subtract decimals in rainfall totals'},
  {id:'mData',  sub:'math', teks:'m4.9',  kind:'sci', bank:'mData',  name:'Storm Log Plots', blurb:'Frequency tables, dot plots and stem-and-leaf plots from the chase log'},
  {id:'mMeas',  sub:'math', teks:'m4.8',  kind:'sci', bank:'mMeas',  name:'Gear Check Conversions', blurb:'Inches to feet, cups to quarts, minutes to hours for the truck'},
  {id:'mAngle', sub:'math', teks:'m4.6',  kind:'sci', bank:'mAngle', name:'Radar Angles', blurb:'Lines, rays, angles, symmetry and degrees on the radar'}
];

window.HQ_AHEAD_MATH_BANKS = {
  mDec:[
    {q:'The rain gauge shows 0.7 inches. What is that as a fraction?',c:['7/10','7/100','1/7','70/10'],why:'One place after the dot is tenths: 0.7 = 7 tenths = 7/10.'},
    {q:'Which number is bigger: 0.6 or 0.45?',c:['0.6','0.45','They are equal','You cannot tell'],why:'Write 0.6 as 0.60. Sixty hundredths is more than forty-five hundredths.'},
    {q:'Monday had 1.25 inches of rain and Tuesday had 0.5 inches. How much in all?',c:['1.75 inches','1.30 inches','6.25 inches','1.20 inches'],why:'Line up the dots: 1.25 + 0.50 = 1.75.'},
    {q:'The gauge read 2.4 inches. Then 0.8 inches drained out. What does it read now?',c:['1.6 inches','2.2 inches','1.4 inches','3.2 inches'],why:'2.4 − 0.8: 24 tenths take away 8 tenths is 16 tenths, which is 1.6.'},
    {q:'What is 35/100 as a decimal?',c:['0.35','3.5','0.035','35.0'],why:'Hundredths take two places after the dot: 35/100 = 0.35.'},
    {q:'Put these in order from least to greatest: 0.9, 0.09, 0.19',c:['0.09, 0.19, 0.9','0.9, 0.19, 0.09','0.19, 0.09, 0.9','0.09, 0.9, 0.19'],why:'As hundredths: 9, 19 and 90. Smallest to biggest is 0.09, 0.19, 0.9.'},
    {q:'In 3.42, what is the value of the 4?',c:['4 tenths (0.4)','4 hundredths (0.04)','4 ones','40'],why:'The first place after the dot is tenths, so the 4 is worth 0.4.'},
    {q:'A storm dropped 0.3 inches, then 0.25 inches. How much more fell the first time?',c:['0.05 inches','0.22 inches','0.55 inches','0.5 inches'],why:'0.30 − 0.25 = 0.05. Write 0.3 as 0.30 first so the places line up.'},
    {q:'On a number line from 0 to 1, where does 0.5 go?',c:['Exactly halfway','Right next to 0','Right next to 1','Past 1'],why:'0.5 = 5/10 = 1/2, so it sits halfway between 0 and 1.'},
    {q:'Which is equal to 0.4?',c:['0.40','0.04','4.0','0.004'],why:'A zero at the END after the dot does not change the value: 4 tenths = 40 hundredths.'}],
  mData:[
    {q:'A frequency table shows Tornado 4, Hail 7, Flood 3. How many storms in all?',c:['14','11','7','12'],why:'Add every count: 4 + 7 + 3 = 14.'},
    {q:'Same table: Tornado 4, Hail 7, Flood 3. How many more hail storms than floods?',c:['4','10','3','7'],why:'7 − 3 = 4.'},
    {q:'A dot plot of rainfall has 3 dots over 1/4 inch and 5 dots over 1/2 inch. How many days had 1/2 inch?',c:['5','3','8','2'],why:'Each dot is one day. Count the dots over 1/2: five.'},
    {q:'A stem-and-leaf plot shows stem 3 with leaves 2 and 8. What numbers are those?',c:['32 and 38','3, 2 and 8','5 and 11','23 and 83'],why:'The stem is the tens and each leaf is the ones: 32 and 38.'},
    {q:'Wind speeds in the log: 12, 15, 15, 18, 20. Which speed shows up most often?',c:['15','12','20','18'],why:'15 appears twice. Every other speed appears once.'},
    {q:'Dot plot: 2 dots over 1/4 mile, 4 dots over 3/4 mile. What is the difference between the longest and shortest distance?',c:['1/2 mile','2 miles','1 mile','3/4 mile'],why:'Longest minus shortest: 3/4 − 1/4 = 2/4 = 1/2 mile.'},
    {q:'A frequency table shows 6 sunny days, 9 rainy days and 5 stormy days. What fraction of the days were stormy?',c:['5/20','5/15','1/5','9/20'],why:'There were 6 + 9 + 5 = 20 days, and 5 were stormy: 5/20.'},
    {q:'Stem-and-leaf: stem 4 has leaves 0, 1, 1, 6. How many numbers are in the 40s?',c:['4','3','46','1'],why:'Each leaf is one number: 40, 41, 41 and 46. That is four.'},
    {q:'Which display shows each piece of data as a dot over a number line?',c:['A dot plot','A frequency table','A stem-and-leaf plot','A map'],why:'Dots stacked over a number line make a dot plot.'}],
  mMeas:[
    {q:'The rope is 3 feet long. How many inches is that?',c:['36 inches','30 inches','15 inches','12 inches'],why:'1 foot = 12 inches, so 3 × 12 = 36.'},
    {q:'The water jug holds 2 gallons. How many quarts is that?',c:['8 quarts','4 quarts','6 quarts','16 quarts'],why:'1 gallon = 4 quarts, so 2 × 4 = 8.'},
    {q:'The chase lasted 3 hours. How many minutes is that?',c:['180 minutes','300 minutes','90 minutes','160 minutes'],why:'1 hour = 60 minutes, so 3 × 60 = 180.'},
    {q:'The cooler weighs 2 pounds. How many ounces is that?',c:['32 ounces','20 ounces','24 ounces','16 ounces'],why:'1 pound = 16 ounces, so 2 × 16 = 32.'},
    {q:'The cable is 4 meters long. How many centimeters is that?',c:['400 centimeters','40 centimeters','4,000 centimeters','104 centimeters'],why:'1 meter = 100 centimeters, so 4 × 100 = 400.'},
    {q:'Which is longer: 5 feet or 2 yards?',c:['2 yards','5 feet','They are the same','You cannot tell'],why:'1 yard = 3 feet, so 2 yards = 6 feet, and 6 feet is longer than 5 feet.'},
    {q:'You leave at 2:15 PM and drive 45 minutes. What time do you get there?',c:['3:00 PM','2:60 PM','2:45 PM','3:15 PM'],why:'15 minutes gets you to 2:30, then 30 more gets you to 3:00. 15 + 45 = 60 minutes = 1 hour.'},
    {q:'The bottle holds 2 liters. How many milliliters is that?',c:['2,000 milliliters','200 milliliters','20 milliliters','2,100 milliliters'],why:'1 liter = 1,000 milliliters, so 2 × 1,000 = 2,000.'},
    {q:'You go from a BIG unit (feet) to a SMALL unit (inches). Will the number get bigger or smaller?',c:['Bigger','Smaller','Stay the same','It depends on the color'],why:'It takes more small units to cover the same length, so you multiply and the number gets bigger.'},
    {q:'A quart is 2 pints. How many pints are in 3 quarts?',c:['6 pints','5 pints','1 pint','9 pints'],why:'3 × 2 = 6.'}],
  mAngle:[
    {q:'An angle smaller than a right angle is called...',c:['Acute','Obtuse','Straight','Parallel'],why:'Acute angles are less than 90°. Think "a cute little angle."'},
    {q:'An angle bigger than a right angle but less than a straight line is...',c:['Obtuse','Acute','Right','Perpendicular'],why:'Obtuse angles are between 90° and 180°.'},
    {q:'Two roads that cross and make square corners are...',c:['Perpendicular','Parallel','Rays','Curved'],why:'Perpendicular lines meet at right angles (90°).'},
    {q:'Two train tracks that never cross, no matter how far they go, are...',c:['Parallel','Perpendicular','Acute','Line segments'],why:'Parallel lines stay the same distance apart and never meet.'},
    {q:'A right angle measures...',c:['90°','180°','45°','360°'],why:'A right angle is a square corner: 90 degrees.'},
    {q:'A ray has...',c:['One endpoint and goes on forever one way','Two endpoints','No endpoints and goes both ways','Three endpoints'],why:'Like a flashlight beam: it starts at one point and keeps going.'},
    {q:'Two angles sit side by side. One is 30° and the other is 60°. How big is the whole angle?',c:['90°','30°','120°','60°'],why:'Angles next to each other add: 30 + 60 = 90.'},
    {q:'A full turn around the radar is 360°. How many degrees is a half turn?',c:['180°','90°','360°','100°'],why:'Half of 360 is 180, which is a straight angle.'},
    {q:'A line of symmetry...',c:['Folds a shape into two matching halves','Is always a curved line','Cuts off a corner','Makes the shape bigger'],why:'Fold along it and both sides line up exactly.'},
    {q:'A whole angle is 100°. One part of it is 40°. What is the other part?',c:['60°','140°','40°','50°'],why:'The parts add up to the whole: 100 − 40 = 60.'}]
};

window.HQ_MISSIONS.push(...window.HQ_AHEAD_MATH_MISSIONS);
Object.assign(window.HQ_BANKS,window.HQ_AHEAD_MATH_BANKS);

Object.assign(window.HQ_LESSONS, {
 "m4.2e": {title:"Decimals",
  big:"A decimal is another way to write a fraction of tens. <b>One place after the dot is tenths, two places is hundredths.</b> 0.7 means 7 tenths, and 0.25 means 25 hundredths.",
  words:[["decimal point","the dot that splits the whole ones from the parts"],["tenths","one whole cut into 10 equal parts"],["hundredths","one whole cut into 100 equal parts"]],
  ways:[{name:"Fraction twin",icon:"🔁",text:"0.3 = 3/10 and 0.47 = 47/100. Read the decimal out loud (\"forty-seven hundredths\") and the fraction is right there."},
   {name:"Compare: same number of places",icon:"⚖️",text:"To compare 0.6 and 0.45, write 0.6 as 0.60. Now it is 60 hundredths vs 45 hundredths, so 0.6 is bigger."},
   {name:"Add and subtract: line up the dots",icon:"📏",text:"Stack the numbers so the dots line up, fill empty spots with 0, then add or subtract like whole numbers."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking 0.45 is bigger than 0.6 because 45 is bigger than 6. Give them the same number of places first."}],
  example:{q:"Monday had 1.25 inches of rain and Tuesday had 0.5 inches. How much rain in all?",steps:["Write 0.5 as 0.50 so both have two places.","Line up the dots: 1.25 on top, 0.50 under it.","Add like whole numbers: 125 + 50 = 175, and keep the dot in line."],answer:"1.75 inches"},
  why:{now:"Decimals open your class's third nine weeks.",later:"5th grade multiplies and divides decimals.",life:"Money is decimals: $1.25 is 1 dollar and 25 hundredths of a dollar."},
  check:[{q:"0.7 as a fraction is...",c:["7/10","7/100","1/7","70/10"],why:"One place after the dot is tenths."},
   {q:"Which is bigger?",c:["0.8","0.75","They are equal","You cannot tell"],why:"0.80 is 80 hundredths, more than 75 hundredths."},
   {q:"0.4 + 0.3 = ?",c:["0.7","0.07","7","0.12"],why:"4 tenths + 3 tenths = 7 tenths."},
   {q:"52/100 as a decimal is...",c:["0.52","5.2","0.052","52"],why:"Hundredths take two places."},
   {q:"1.5 − 0.2 = ?",c:["1.3","1.7","0.3","1.48"],why:"15 tenths − 2 tenths = 13 tenths."},
   {q:"Which equals 0.9?",c:["0.90","0.09","9.0","0.009"],why:"A zero at the end after the dot does not change it."}]},
 "m4.9": {title:"Reading data and graphs",
  big:"Data is information you count or measure. A <b>frequency table</b> counts, a <b>dot plot</b> stacks one dot per piece of data over a number line, and a <b>stem-and-leaf plot</b> splits each number into tens (stem) and ones (leaf).",
  words:[["data","facts or numbers you collect"],["frequency","how many times something happens"],["dot plot","one dot for each piece of data, over a number line"]],
  ways:[{name:"Frequency table",icon:"📋",text:"Each row is a choice and its count. Add the counts for the total. Subtract two counts for \"how many more.\""},
   {name:"Dot plot",icon:"⚫",text:"Count the dots over a number to find how many. The highest stack is the most common value."},
   {name:"Stem-and-leaf",icon:"🌱",text:"Stem 3 with leaves 2 and 8 means 32 and 38. Every leaf is one number."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Reading the number on the line instead of counting the dots. The line says WHAT, the dots say HOW MANY."}],
  example:{q:"Dot plot of chase distances: 2 dots over 1/4 mile, 4 dots over 3/4 mile. How much farther is the longest chase than the shortest?",steps:["Find the shortest distance with a dot: 1/4 mile.","Find the longest distance with a dot: 3/4 mile.","Subtract: 3/4 − 1/4 = 2/4, which is 1/2."],answer:"1/2 mile"},
  why:{now:"Data comes right after decimals in your class.",later:"5th grade adds scatterplots and bar graphs with scales.",life:"Weather reports, sports stats and video game scores are all data."},
  check:[{q:"Hail 7, Flood 3. How many more hail?",c:["4","10","3","21"],why:"7 − 3 = 4."},
   {q:"Stem 2, leaf 5 means...",c:["25","2 and 5","7","52"],why:"Stem is tens, leaf is ones."},
   {q:"In a dot plot, each dot stands for...",c:["One piece of data","Ten pieces","A number line","A stem"],why:"One dot, one piece of data."},
   {q:"Counts 3, 5 and 2. The total is...",c:["10","8","5","30"],why:"3 + 5 + 2 = 10."},
   {q:"The tallest stack in a dot plot shows...",c:["The most common value","The biggest number","The smallest number","Nothing"],why:"Most dots = happened most often."},
   {q:"Stem 4 with leaves 1, 1, 6 has how many numbers?",c:["3","2","46","1"],why:"One number per leaf."}]},
 "m4.8": {title:"Measuring and converting units",
  big:"Converting means saying the same amount in a different unit. <b>Going from a big unit to a small unit, multiply.</b> 3 feet is 3 × 12 = 36 inches.",
  words:[["convert","change to a different unit without changing the amount"],["customary","inches, feet, cups, pounds"],["metric","centimeters, meters, liters, grams"]],
  ways:[{name:"Big to small: multiply",icon:"✖️",text:"1 foot = 12 inches, so 4 feet = 4 × 12 = 48 inches. More of the small unit fits."},
   {name:"Know the key facts",icon:"🔑",text:"12 inches = 1 foot, 3 feet = 1 yard, 16 ounces = 1 pound, 4 quarts = 1 gallon, 2 cups = 1 pint, 2 pints = 1 quart, 100 cm = 1 m, 1,000 mL = 1 L, 60 minutes = 1 hour."},
   {name:"Time on a number line",icon:"⏱️",text:"To add time, jump to the next easy stop first. 2:15 + 45 minutes: jump 15 to 2:30, then 30 more to 3:00."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Dividing when going from big to small. Feet to inches makes the number BIGGER, so multiply."}],
  example:{q:"Which is longer: 5 feet or 2 yards?",steps:["Change both to the same unit. 1 yard = 3 feet.","2 yards = 2 × 3 = 6 feet.","Compare: 6 feet is more than 5 feet."],answer:"2 yards is longer."},
  why:{now:"Measuring and converting comes after data in your class.",later:"5th grade converts inside the same system with bigger numbers and decimals.",life:"Recipes, gas in the car and how long until the storm hits all use units."},
  check:[{q:"2 feet = ? inches",c:["24","14","6","12"],why:"2 × 12 = 24."},
   {q:"1 gallon = ? quarts",c:["4","2","8","16"],why:"Four quarts in a gallon."},
   {q:"2 hours = ? minutes",c:["120","60","200","100"],why:"2 × 60 = 120."},
   {q:"Feet to inches: the number gets...",c:["Bigger","Smaller","Stays the same","Goes negative"],why:"Small units: you need more of them."},
   {q:"3 meters = ? centimeters",c:["300","30","3,000","103"],why:"3 × 100 = 300."},
   {q:"1 pound = ? ounces",c:["16","12","10","100"],why:"Sixteen ounces in a pound."}]},
 "m4.6": {title:"Lines, angles and symmetry",
  big:"Shapes are built from <b>points, lines, segments and rays</b>. Where two rays meet you get an <b>angle</b>, measured in degrees. A right angle is 90°, a straight angle is 180° and a full turn is 360°.",
  words:[["ray","starts at a point and goes on forever one way"],["perpendicular","lines that meet at a right angle"],["parallel","lines that never meet"]],
  ways:[{name:"Name the angle by size",icon:"📐",text:"Acute: less than 90°. Right: exactly 90°, a square corner. Obtuse: more than 90° but less than 180°. Straight: 180°."},
   {name:"Parallel vs perpendicular",icon:"🛤️",text:"Train tracks are parallel: same distance apart, never meet. A plus sign is perpendicular: square corners where they cross."},
   {name:"Angles add",icon:"➕",text:"Two angles side by side make one bigger angle. 30° + 60° = 90°. If you know the whole and one part, subtract to find the other part."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking longer arms make a bigger angle. The size is how far it OPENS, not how long the lines are."}],
  example:{q:"A whole angle is 100°. One part is 40°. How big is the other part?",steps:["The two parts together make the whole: part + part = 100°.","You know one part is 40°.","Subtract: 100 − 40 = 60."],answer:"60°"},
  why:{now:"Lines and angles finish your class's third nine weeks.",later:"5th grade sorts shapes by their sides and angles.",life:"Radar sweeps in degrees, and a compass uses 360° for a full circle."},
  check:[{q:"Less than 90° is...",c:["Acute","Obtuse","Right","Straight"],why:"Small and sharp."},
   {q:"A square corner is...",c:["90°","180°","45°","360°"],why:"A right angle."},
   {q:"Lines that never meet are...",c:["Parallel","Perpendicular","Rays","Acute"],why:"Like train tracks."},
   {q:"Half of a full turn is...",c:["180°","90°","360°","120°"],why:"360 ÷ 2 = 180."},
   {q:"20° + 70° = ?",c:["90°","50°","100°","140°"],why:"Angles side by side add."},
   {q:"A ray has how many endpoints?",c:["1","2","0","3"],why:"It starts at one and goes on forever."}]}
});

(function(){
const V=window.HQ_VIS;if(!V||!window.HQ_LESSONS)return;
const P=(art,cap)=>({art,cap});
const ok='#5fd17a',no='#ff6b6f',Y='#ffc83d',B='#6fa8ff',O='#ff9a4a';
const ART={
'm4.2e':{
  big:P(V.grid(10,10,{fillN:25,s:22,top:'1 whole = 100 squares',under:'25 shaded = 0.25',col:B}),'A whole cut into 100 squares. 25 are shaded, so this is 25 hundredths: 0.25.'),
  ways:{0:P(V.table([['0.3','3/10','three tenths'],['0.47','47/100','forty-seven hundredths'],['0.05','5/100','five hundredths']],['Decimal','Fraction','Say it']),'Read the decimal out loud and you hear its fraction.'),
    1:P(V.bars([['0.6 = 0.60',60,ok,'60 hundredths'],['0.45',45,B,'45 hundredths']],{max:100,lw:110}),'Same number of places, then compare: 60 hundredths beats 45.'),
    2:P(V.table([['  1.25'],['+ 0.50'],['  1.75']],['Dots in a line']),'Fill the empty spot with 0 and keep the dots stacked.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['0.45 > 0.6','because 45 > 6']},{icon:'✅',h:'Truth',col:ok,lines:['0.60 > 0.45','60 hundredths > 45']}]),'Give both the same number of places before you compare.')},
  ex:P(V.numline({min:0,max:2,step:0.25,every:0.5,marks:[{v:1.25,t:'1.25'},{v:1.75,t:'1.75',col:ok}],jumps:[{a:1.25,b:1.75,t:'+0.5'}]}),'Start at 1.25 and jump 0.5 more: you land on 1.75.')},
'm4.9':{
  big:P(V.cols([{icon:'📋',h:'Frequency table',col:B,lines:['choice + count']},{icon:'⚫',h:'Dot plot',col:Y,lines:['one dot each','over a number line']},{icon:'🌱',h:'Stem-and-leaf',col:ok,lines:['tens | ones']}]),'Three ways to show the same kind of data.'),
  ways:{0:P(V.table([['🌪️ Tornado','4'],['🧊 Hail','7'],['🌊 Flood','3'],['Total','14']],['Storm','Count']),'Add the counts for the total: 4 + 7 + 3 = 14.'),
    1:P(V.bars([['1/4 mile',2,B,'● ●'],['1/2 mile',1,B,'●'],['3/4 mile',4,Y,'● ● ● ●']],{max:4,lw:90}),'Count the dots at each distance. 3/4 mile has the most.'),
    2:P(V.table([['3','2  8'],['4','0  1  1  6']],['Stem (tens)','Leaf (ones)']),'Stem 3 with leaves 2, 8 is 32 and 38. Stem 4 holds 40, 41, 41 and 46.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['read the number','on the line']},{icon:'✅',h:'Truth',col:ok,lines:['count the dots','for how many']}]),'The line says what, the dots say how many.')},
  ex:P(V.numline({min:0,max:1,step:0.25,label:v=>({0:'0',0.25:'1/4',0.5:'1/2',0.75:'3/4',1:'1'})[v],marks:[{v:0.25,t:'shortest',col:B},{v:0.75,t:'longest',col:Y}],jumps:[{a:0.25,b:0.75,t:'1/2 mile'}]}),'Shortest dot at 1/4, longest at 3/4: the gap is 2/4 = 1/2 mile.')},
'm4.8':{
  big:P(V.flow([['📏','3 feet'],['× 12','inches in a foot'],['36 inches','same rope']]),'Big unit to small unit: multiply by how many small ones fit in one big one.'),
  ways:{0:P(V.cols([{icon:'🐘',h:'Big unit',col:B,lines:['4 feet']},{icon:'🐜',h:'Small unit',col:ok,lines:['4 × 12 = 48 inches']}]),'More small units fit, so the number grows.'),
    1:P(V.table([['1 foot','12 inches'],['1 yard','3 feet'],['1 pound','16 ounces'],['1 gallon','4 quarts'],['1 meter','100 centimeters'],['1 hour','60 minutes']],['One...','equals...']),'The key facts to know cold.'),
    2:P(V.numline({min:0,max:60,step:15,label:v=>({0:'2:15',15:'2:30',30:'2:45',45:'3:00',60:'3:15'})[v],marks:[{v:0,t:'leave'},{v:45,t:'arrive',col:ok}],jumps:[{a:0,b:15,t:'+15'},{a:15,b:45,t:'+30'}]}),'2:15 plus 45 minutes: jump 15 to 2:30, then 30 more to 3:00.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['feet to inches:','divide']},{icon:'✅',h:'Truth',col:ok,lines:['feet to inches:','multiply by 12']}]),'Big to small means multiply.')},
  ex:P(V.bars([['5 feet',5,B,'5 ft'],['2 yards',6,ok,'6 ft']],{max:6,lw:80}),'Change 2 yards to 6 feet, then compare: 6 feet is longer.')},
'm4.6':{
  big:P(V.tiles([['📐','acute','less than 90°',ok],['⬛','right','exactly 90°',Y],['🔺','obtuse','90° to 180°',O],['➖','straight','180°',B]]),'Four angle names, sorted by how far the angle opens.'),
  ways:{0:P(V.bars([['acute',45,ok,'45°'],['right',90,Y,'90°'],['obtuse',135,O,'135°'],['straight',180,B,'180°']],{max:180,lw:80}),'Each angle opens wider than the one before it.'),
    1:P(V.cols([{icon:'🛤️',h:'Parallel',col:B,lines:['never meet','same distance apart']},{icon:'➕',h:'Perpendicular',col:ok,lines:['cross','square corners']}]),'Never meet vs meet at 90°.'),
    2:P(V.flow([['30°','one part'],['60°','other part'],['90°','whole angle']],{syms:['+','=']}),'Side-by-side angles add up to the whole.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['long arms','= big angle']},{icon:'✅',h:'Truth',col:ok,lines:['how far it opens','= angle size']}]),'Arm length does not change the angle.')},
  ex:P(V.flow([['100°','whole'],['40°','one part'],['60°','other part']],{syms:['−','=']}),'Whole minus the part you know gives the missing part.')}
};
const CS=(items,end,caps,o)=>V.chainSteps(items,Object.assign({end,caps},o||{}));
const STEPS={
'm4.2e':CS([['0️⃣','0.5 becomes 0.50'],['📏','line up the dots'],['➕','125 + 50 = 175']],['✅','1.75 inches'],
  ['Give both numbers two places: 0.5 and 0.50 are the same amount.','Stack 1.25 over 0.50 so the dots sit in one line.','Add like whole numbers, then put the dot back in line.']),
'm4.9':CS([['🔵','shortest: 1/4 mile'],['🟡','longest: 3/4 mile'],['➖','3/4 − 1/4 = 2/4']],['✅','1/2 mile farther'],
  ['Find the smallest number that has a dot over it.','Find the biggest number that has a dot over it.','Subtract the two. 2/4 is the same as 1/2.']),
'm4.8':CS([['🔁','same unit: feet'],['✖️','2 yards = 6 feet'],['⚖️','6 feet > 5 feet']],['✅','2 yards is longer'],
  ['You cannot compare yards and feet until they match. 1 yard = 3 feet.','2 × 3 = 6, so 2 yards is 6 feet.','Now compare: 6 feet is more than 5 feet.']),
'm4.6':CS([['🧩','part + part = 100°'],['🔢','one part is 40°'],['➖','100 − 40 = 60']],['✅','60°'],
  ['The two smaller angles fit together to make the whole angle.','You already know one of the parts.','Take the known part away from the whole to find the missing part.'])
};
for(const k in STEPS){if(ART[k])ART[k].ex=Object.assign({},ART[k].ex,{steps:STEPS[k]})}
V.merge(window.HQ_LESSONS,ART);
if(window.HQ_LESSON_ART)Object.assign(window.HQ_LESSON_ART,ART);
})();
