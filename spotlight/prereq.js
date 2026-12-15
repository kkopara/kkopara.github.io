window.HQ_PREREQ = {
  skills: {
    'p5.3':  {code:'5.2B, 5.3K', name:'Comparing and adding decimals', gen:'pDec5', sub:'math'},
    'p5.3f': {code:'5.3I, 5.3J, 5.3L', name:'Multiplying and dividing with fractions', gen:'pFracMD5', sub:'math'},
    'p5.4f': {code:'5.4E–F', name:'Order of operations with parentheses', gen:'pOps5', sub:'math'},
    'p5.4b': {code:'5.4B',   name:'Finding the unknown number in an equation', gen:'pUnknown5', sub:'math'},
    'p4.3':  {code:'4.3C',   name:'Equivalent fractions and simplest form', gen:'pEquiv5', sub:'math'},
    'p5.4c': {code:'5.4C–D', name:'Number patterns: y = ax and y = x + a', gen:'pPattern5', sub:'math'},
    'p5.4h': {code:'5.4H',   name:'Area and perimeter of rectangles', gen:'pRect5', sub:'math'},
    'p5.8':  {code:'5.8A–C', name:'Graphing points in the first quadrant', gen:'pCoord5', sub:'math'},
    'p5.9':  {code:'5.9A–C', name:'Bar graphs, dot plots and stem-and-leaf plots', gen:null, sub:'math'},
    'p5.10': {code:'5.10A–F', name:'Income, taxes and ways to pay', gen:null, sub:'math'}
  },
  own: {},
  map: {
    'm6.3':  {pre:['p5.3','p5.3f']},
    'm6.7':  {pre:['p5.4f']},
    'm6.9':  {pre:['p5.4b','m6.7','m6.3']},
    'm6.4':  {pre:['p4.3','p5.4c']},
    'm6.8':  {pre:['p5.4h','m6.7']},
    'm6.6':  {pre:['p5.4c','p5.8']},
    'm6.11': {pre:['p5.8','p5.9','m6.3']},
    'm6.14': {pre:['p5.10','m6.4']}
  }
};
