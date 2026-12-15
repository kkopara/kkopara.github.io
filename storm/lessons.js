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
