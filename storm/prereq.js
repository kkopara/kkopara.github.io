window.HQ_PREREQ = {
  skills: {
    'p3.2':  {code:'3.2A–D', name:'Place value to 100,000 and rounding to 10 and 100', gen:'pPlace3', sub:'math'},
    'p3.3':  {code:'3.3A–H', name:'Fractions as equal parts of a whole', gen:'pFrac3', sub:'math'},
    'p3.4a': {code:'3.4A',   name:'Adding and subtracting within 1,000', gen:'pAdd3', sub:'math'},
    'p3.4d': {code:'3.4D–E', name:'Equal groups and arrays', gen:'pGroups', sub:'math'},
    'p3.4j': {code:'3.4F, 3.4J', name:'Division facts', gen:'pDivFacts', sub:'math'},
    'p3.4k': {code:'3.4K',   name:'One-step multiply and divide problems', gen:'pWord3', sub:'math'},
    'p3.6c': {code:'3.6C, 3.7B', name:'Area by rows and columns, and perimeter', gen:'pArea3', sub:'math'},
    'p3.6a': {code:'3.6A',   name:'Sorting 2D and 3D shapes', gen:null, sub:'math'},
    'p3.7':  {code:'3.7C–E', name:'Measuring time, liquid volume and weight', gen:null, sub:'math'},
    'p3.8':  {code:'3.8A',   name:'Tables, dot plots, pictographs and bar graphs', gen:null, sub:'math'},
    'p3.9':  {code:'3.9A–F', name:'Earning, saving and spending choices', gen:null, sub:'math'}
  },
  own: {'m4.4f': 'pFacts'},
  map: {
    'm4.2':  {pre:['p3.2']},
    'm4.2e': {pre:['m4.2','p3.3']},
    'm4.4a': {pre:['p3.4a','m4.2']},
    'm4.4f': {pre:['p3.4d']},
    'm4.4d': {pre:['m4.4f','m4.2']},
    'm4.4e': {pre:['p3.4j','m4.4d']},
    'm4.4h': {pre:['p3.4k','m4.4d']},
    'm4.3':  {pre:['p3.3']},
    'm4.5':  {pre:['p3.6c','m4.4d']},
    'm4.6':  {pre:['p3.6a']},
    'm4.8':  {pre:['p3.7','m4.4d']},
    'm4.9':  {pre:['p3.8']},
    'm4.10': {pre:['p3.9','m4.4a']}
  }
};
