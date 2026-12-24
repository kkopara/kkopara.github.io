(function(){
const A = window.Astronomy;
// Where the sky is drawn for. SKY.setLoc moves it; app.js decides between the backyard, the phone's location and a picked place.
const HOME_LAT = 29.76, HOME_LON = -95.6;
const HOME_TZ = 'America/Chicago';
let OBS, TZ;
const SKY = {};

SKY.home = {lat:HOME_LAT, lon:HOME_LON, tz:HOME_TZ};
SKY.setLoc = function(l){
  OBS = new A.Observer(l.lat, l.lon, 40);
  TZ = l.tz || HOME_TZ;
  SKY.loc = {lat:l.lat, lon:l.lon};
  SKY.tz = TZ;
};
SKY.setLoc(SKY.home);

// "Today" at the spot, as y/m/d numbers
SKY.katyDate = function(d){
  const p = new Intl.DateTimeFormat('en-US',{timeZone:TZ,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d||new Date());
  const g = t => +p.find(x=>x.type===t).value;
  return {y:g('year'), m:g('month'), d:g('day')};
};
// A Date for local clock time h:mm on that date at the spot (any time zone, handles daylight saving)
SKY.katyTime = function(y,m,d,h,mi){
  const want = Date.UTC(y,m-1,d,h,mi||0);
  const f = new Intl.DateTimeFormat('en-US',{timeZone:TZ,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'});
  let t = want;
  for (let i=0;i<2;i++) { const p = f.formatToParts(new Date(t)), g = k => +p.find(x=>x.type===k).value;
    t += want - Date.UTC(g('year'),g('month')-1,g('day'),g('hour'),g('minute')); }
  return new Date(t);
};
SKY.fmtTime = d => d ? d.toLocaleTimeString('en-US',{timeZone:TZ,hour:'numeric',minute:'2-digit'}) : '';
SKY.fmtDay = d => d.toLocaleDateString('en-US',{timeZone:TZ,weekday:'short',month:'short',day:'numeric'});
SKY.fmtLong = d => d.toLocaleDateString('en-US',{timeZone:TZ,weekday:'long',month:'long',day:'numeric'});

const BODY = {Moon:A.Body.Moon, Mercury:A.Body.Mercury, Venus:A.Body.Venus, Mars:A.Body.Mars, Jupiter:A.Body.Jupiter, Saturn:A.Body.Saturn};
SKY.planets = ['Venus','Mars','Jupiter','Saturn','Mercury'];

SKY.horizBody = function(name, date){
  const eq = A.Equator(BODY[name], date, OBS, true, true);
  const h = A.Horizon(date, OBS, eq.ra, eq.dec, 'normal');
  return {alt:h.altitude, az:h.azimuth};
};
// How long light takes to get here from a planet or the Moon, in minutes
SKY.lightMin = (name, date) => A.GeoVector(BODY[name], date, true).Length() * 8.3168;
SKY.horizFixed = function(raH, dec, date){
  const h = A.Horizon(date, OBS, raH, dec, 'normal');
  return {alt:h.altitude, az:h.azimuth};
};
SKY.moon = function(date){
  const ill = A.Illumination(A.Body.Moon, date);
  const ph = A.MoonPhase(date); // 0 new, 90 first q, 180 full, 270 last q
  return {frac: ill.phase_fraction, phase: ph, waxing: ph < 180};
};
SKY.moonName = function(m){
  const p = m.phase, f = Math.round(m.frac*100);
  if (f <= 3) return 'New moon';
  if (f >= 97) return 'Full moon';
  if (Math.abs(p-90) < 8) return 'First quarter (half moon)';
  if (Math.abs(p-270) < 8) return 'Last quarter (half moon)';
  if (f < 50) return (m.waxing?'Waxing':'Waning')+' crescent';
  return (m.waxing?'Waxing':'Waning')+' gibbous';
};
SKY.riseSet = function(name, dir, from, days){
  const t = A.SearchRiseSet(BODY[name] || A.Body.Sun, OBS, dir, from, days||1.2);
  return t ? t.date : null;
};
SKY.sunset = from => SKY.riseSet('Sun', -1, from, 1);
SKY.dark = function(from){ // end of astronomical-ish twilight (sun at -12, good enough for a backyard)
  const t = A.SearchAltitude(A.Body.Sun, OBS, -1, from, 1, -12);
  return t ? t.date : null;
};
SKY.compass = function(az){
  const n = ['north','north-northeast','northeast','east-northeast','east','east-southeast','southeast','south-southeast','south','south-southwest','southwest','west-southwest','west','west-northwest','northwest','north-northwest'];
  return n[Math.round(az/22.5)%16];
};
SKY.height = function(alt){
  if (alt < 0) return 'below the horizon';
  if (alt < 15) return 'low, just over the rooftops';
  if (alt < 35) return 'about a third of the way up';
  if (alt < 60) return 'about halfway up';
  if (alt < 80) return 'high up';
  return 'almost straight overhead';
};
// a fist at arm's length is about 10 degrees
SKY.fists = alt => Math.max(0, Math.round(alt/10));
SKY.fistsUp = alt => { const n = SKY.fists(alt); return `${n} fist${n === 1 ? '' : 's'} up`; };

// Where a target is at a time: {alt, az}
SKY.where = function(t, date){
  if (t.body) return SKY.horizBody(t.body, date);
  return SKY.horizFixed(t.ra, t.dec, date);
};

// Is it a good time for this target? needs to be well up and (for faint ones) a dark-ish sky
SKY.ok = function(t, date, moonFrac, moonUp){
  const w = SKY.where(t, date);
  if (w.alt < (t.minAlt||15)) return {ok:false, w};
  if (t.needsDark && moonUp && moonFrac > 0.6) return {ok:false, w, moonWash:true};
  if (t.needsDark && moonUp && moonFrac > 0.35) return {ok:true, w, dim:true};
  return {ok:true, w};
};

// Plan one evening. y/m/d = that evening's date at the spot
SKY.night = function(y,m,d){
  const noon = SKY.katyTime(y,m,d,12,0);
  const set = SKY.sunset(noon) || SKY.katyTime(y,m,d,17,30);
  const dark = SKY.dark(set) || new Date(set.getTime()+75*60e3);
  const look = SKY.katyTime(y,m,d,20,0);           // 8 PM: kid-friendly look time
  const late = SKY.katyTime(y,m,d,21,30);
  const mo = SKY.moon(look);
  const moonAlt = SKY.horizBody('Moon', look).alt;
  const moonSet = SKY.riseSet('Moon', -1, noon, 1);
  const moonRise = SKY.riseSet('Moon', +1, noon, 1);
  const planets = SKY.planets.map(p=>{
    const a = SKY.horizBody(p, look), b = SKY.horizBody(p, late);
    const best = a.alt >= b.alt ? {at:look, ...a} : {at:late, ...b};
    return {name:p, alt8:a.alt, alt930:b.alt, best, set: SKY.riseSet(p,-1,noon,1), rise: SKY.riseSet(p,+1,noon,1)};
  }).filter(p=>p.best.alt>12);
  // moon is "up for the telescope" in the evening if above 15 degrees at 8 or 9:30
  const moonAlt2 = SKY.horizBody('Moon', late).alt;
  const moonEvening = Math.max(moonAlt, moonAlt2) > 15;
  const shower = (window.SHOWERS||[]).find(s=>s.y===y && s.m===m && s.d===d) || null;
  // scoring
  let tags = [], score = 0;
  const f = mo.frac;
  if (moonEvening && f >= 0.25 && f < 0.85) { tags.push('craters'); score += 3 + (1 - Math.abs(f-0.5)*2)*2; }
  else if (moonEvening && f >= 0.85) { tags.push('bright'); score += 1; }
  const moonAlt11 = SKY.horizBody('Moon', SKY.katyTime(y,m,d,23,0)).alt;
  const moonDown = Math.max(moonAlt, moonAlt2, moonAlt11) < 0;   // no moon from dusk to 11 PM
  const moonLowThin = f < 0.25 && Math.max(moonAlt, moonAlt2) < 25;
  if (moonDown || moonLowThin) { tags.push('dark'); score += 2.5; }
  planets.forEach(p=>{ if(p.name==='Saturn'||p.name==='Jupiter') score += 1.5; else score += .5; });
  if (planets.some(p=>p.name==='Jupiter' && p.alt930 > 15)) tags.push('jupiter');
  if (planets.some(p=>p.name==='Saturn')) tags.push('saturn');
  if (shower) { tags.push('meteors'); score += shower.strength * (moonAlt2 > 10 && f > .5 ? .4 : 1); }
  // school night penalty is gentle; weekends get a nudge
  const dow = new Date(Date.UTC(y,m-1,d)).getUTCDay();
  if (dow===5||dow===6) score += .7;
  return {y,m,d,dow,set,dark,look,moonDown,moonAlt11,moon:mo,moonAlt,moonEvening,moonSet,moonRise,planets,shower,tags,score};
};

// Next n nights from today
SKY.nights = function(n, start){
  const out = [];
  const t0 = start || new Date();
  for (let i=0;i<n;i++){
    const k = SKY.katyDate(new Date(t0.getTime()+i*864e5));
    out.push(SKY.night(k.y,k.m,k.d));
  }
  return out;
};

window.SKY = SKY;
})();
