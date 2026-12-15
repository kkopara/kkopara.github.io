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
