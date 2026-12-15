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
