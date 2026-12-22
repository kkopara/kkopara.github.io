/* Words and lists. Logic lives in app.js. */
self.SW = {
  // public default is west Houston; "Use my spot" saves the real one on the device only
  home: { lat: 29.76, lon: -95.6 },
  sites: [
    { id: 'HGX', name: 'Houston' }, { id: 'LCH', name: 'Lake Charles' }, { id: 'EWX', name: 'Austin and San Antonio' },
    { id: 'CRP', name: 'Corpus Christi' }, { id: 'GRK', name: 'Central Texas' }, { id: 'FWS', name: 'Dallas and Fort Worth' }, { id: 'SHV', name: 'Shreveport' }
  ],
  towns: [
    ['Houston', 29.76, -95.37, 1], ['Katy', 29.79, -95.82, 1], ['Galveston', 29.30, -94.80, 1], ['Conroe', 30.31, -95.46, 1], ['Sugar Land', 29.62, -95.63, 2],
    ['Sealy', 29.78, -96.16, 1], ['Brenham', 30.17, -96.40, 1], ['College Station', 30.63, -96.33, 1], ['Huntsville', 30.72, -95.55, 1], ['Columbus', 29.71, -96.54, 1],
    ['Victoria', 28.81, -97.00, 1], ['Bay City', 28.98, -95.97, 1], ['Wharton', 29.31, -96.10, 1], ['Beaumont', 30.08, -94.13, 1], ['Pasadena', 29.69, -95.21, 2],
    ['Angleton', 29.17, -95.43, 2], ['Hempstead', 30.10, -96.08, 2], ['Tomball', 30.10, -95.62, 2], ['Baytown', 29.74, -94.98, 2], ['Livingston', 30.71, -94.93, 1],
    ['Lufkin', 31.34, -94.73, 1], ['Austin', 30.27, -97.74, 1], ['San Antonio', 29.42, -98.49, 1], ['Waco', 31.55, -97.15, 1], ['Dallas', 32.78, -96.80, 1], ['Fort Worth', 32.76, -97.33, 1],
    ['Corpus Christi', 27.80, -97.40, 1], ['Laredo', 27.51, -99.51, 1], ['Lake Charles', 30.23, -93.22, 1], ['Lafayette', 30.22, -92.02, 1], ['Shreveport', 32.53, -93.75, 1], ['Tyler', 32.35, -95.30, 1],
    ['Alexandria', 31.31, -92.45, 1], ['Texarkana', 33.43, -94.05, 1], ['Killeen', 31.12, -97.73, 1], ['Kingsville', 27.52, -97.86, 1], ['Wichita Falls', 33.91, -98.49, 1]
  ],
  // most serious first; the first one that covers home drives the big sign
  alerts: [
    ['Tornado Warning', 'red', 'Go to the safe spot now', 'A tornado was seen or radar shows strong spin. A small room in the middle of the house, lowest floor, no windows. Shoes on, cover your head.'],
    ['Extreme Wind Warning', 'red', 'Take shelter now', 'Winds over 115 mph are arriving. Go to the same safe spot you use for a tornado.'],
    ['Hurricane Warning', 'red', 'A hurricane is coming', 'Finish getting ready and follow what local officials say about leaving.'],
    ['Storm Surge Warning', 'red', 'The ocean could push onto land', 'If officials say leave, leave.'],
    ['Flash Flood Warning', 'red', 'Flooding is happening or about to', 'Stay off the roads. Never walk or drive into water over a road.'],
    ['Severe Thunderstorm Warning', 'red', 'A dangerous storm is close', 'Expect winds of 58 mph or more, or hail an inch wide or bigger. Go inside and stay away from windows.'],
    ['Tornado Watch', 'yellow', 'Tornadoes are possible', 'Nothing has been spotted here yet. Know your safe spot and keep phones charged and loud.'],
    ['Severe Thunderstorm Watch', 'yellow', 'Severe storms are possible', 'Storms could turn dangerous in the next few hours. Bring in loose things from the yard.'],
    ['Tropical Storm Warning', 'yellow', 'A tropical storm is coming', 'Expect strong wind and heavy rain. Bring in loose things from the yard.'],
    ['Flood Warning', 'yellow', 'High water nearby', 'A river, creek or low spot is flooding. Keep away from the water.'],
    ['Flood Watch', 'yellow', 'Flooding is possible', 'Heavy rain could flood low roads.'],
    ['Special Weather Statement', 'yellow', 'Heads up from the forecasters', 'A storm nearby is worth watching, but it is below warning strength.']
  ],
  replay: {
    site: 'HGX', name: 'Pasadena tornado', from: '2023-01-24T20:00:00Z', to: '2023-01-24T21:00:00Z', center: { lat: 29.65, lon: -95.2 },
    note: 'Jan 24, 2023. A strong EF3 tornado crossed Pasadena and Deer Park. Look in the yellow circle: bright green touching bright red. Press Play to watch it move, and Pause to stop.',
    rainNote: 'Jan 24, 2023. This is the rain from the same storm. Press Spin to see where the air was turning.',
    look: { at: '2023-01-24T20:32:00Z', lat: 29.74, lon: -95.07 }
  },
  cards: [
    { t: 'Watch or warning?', q: 'Which one means go to the safe spot right now?', a: 'Warning. A watch means the ingredients are here. A warning means it is happening, or radar sees it coming.', art: 'cake' },
    { t: 'The hook', q: 'What shape on the rain map makes chasers sit up?', a: 'A hook, curled like a fishing hook, usually on the southwest side of a big storm. Rain is being wrapped around spinning air.', art: 'hook' },
    { t: 'Red beside green', q: 'On the Spin map, what does red touching green mean?', a: 'Green blows toward the radar and red blows away. Side by side in one tight spot, the same distance from the radar, the air may be going in a circle.', art: 'spin' },
    { t: 'Flash to bang', q: 'You count 10 seconds between lightning and thunder. How far away was it?', a: '2 miles. Sound needs about 5 seconds to go one mile, so divide by 5. If you can hear thunder, you are close enough to be struck.', art: 'bolt' },
    { t: 'Shelf or wall?', q: 'A long low cloud rolls in ahead of the rain. Shelf cloud or wall cloud?', a: 'Shelf cloud. It rides the cold air rushing out in front. A wall cloud hangs lower under the back of the storm, and it can spin.', art: 'shelf' },
    { t: 'Hail sizes', q: 'How big does hail have to be for a severe storm?', a: 'One inch, about the size of a quarter. Golf balls are 1.75 inches, and those dent cars.', art: 'hail' },
    { t: 'Why a line of storms?', q: 'What lines storms up in a row?', a: 'Often a cold front. Heavy cold air slides under warm, wet Gulf air and shoves it up along one long edge.', art: 'front' },
    { t: 'The beam goes up', q: 'Can radar see the ground under a far storm?', a: 'No. The beam climbs as it travels, so 100 miles out it is more than a mile up. That is why people on the ground still call in what they see.', art: 'beam' },
    { t: 'When is it over?', q: 'The rain stopped. Can you go outside?', a: 'Wait 30 minutes after the last thunder. Lightning can strike miles away from the rain.', art: 'bolt' },
    { t: 'What is that purple?', q: 'What makes radar light up pink and purple?', a: 'Usually hail. Wet ice bounces back far more of the radar beam than raindrops do.', art: 'hail' }
  ],
  news: { date: 'December 22, 2026', title: 'Stormwatch opens', items: ['Live Houston radar with Rain and Spin maps', 'Warnings for your spot, storm distance and hours ahead', 'Spotter cards, lightning counter, practice drill and a real tornado replay'], why: 'Storms were on the way and the family wanted to watch them together on the TV, with something for a storm chaser to learn.' }
};
