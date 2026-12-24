'use strict';
// Telugu calendar worked out on the phone from the positions of the sun and moon, so every year is there without an update.
// Sunrise and daily times are for Hyderabad. Times inside this file are days since 1970 in India time (IST).
const Panchangam = (() => {
  const LAT = 17.384, LON = 78.456, RAD = Math.PI / 180, IST = 5.5 / 24, MIN = 1 / 1440;
  const sin = x => Math.sin(x * RAD), cos = x => Math.cos(x * RAD), turn = x => ((x % 360) + 360) % 360, near = x => turn(x + 180) - 180;
  // centuries since 2000; the clock runs about 69 seconds behind the even time the formulas use
  const century = t => (t - IST - 10957.5 + 69.2 / 86400) / 36525;

  // Jean Meeus, Astronomical Algorithms, chapters 25 and 47: D, M, M', F, millionths of a degree
  const MOON = [[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],
    [0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],
    [2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],
    [1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],
    [2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],
    [2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]];
  function moon(t) {
    const T = century(t), T2 = T * T, L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2, D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2, M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2;
    const m = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2, F = 93.272095 + 483202.0175233 * T - 0.0036539 * T2, E = 1 - 0.002516 * T - 0.0000074 * T2;
    let s = 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(L - F) + 318 * sin(53.09 + 479264.29 * T);
    for (const [d, a, b, f, c] of MOON) s += c * (a ? (a % 2 ? E : E * E) : 1) * sin(d * D + a * M + b * m + f * F);
    return turn(L + s / 1e6);
  }
  function sun(t) {
    const T = century(t), M = 357.5291092 + 35999.0502909 * T;
    return turn(280.46646 + 36000.76983 * T + 0.0003032 * T * T + (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M) - 0.00569
      + 0.00134 * cos(153.23 + 22518.7541 * T) + 0.00154 * cos(216.57 + 45037.5082 * T) + 0.002 * cos(312.69 + 32964.3577 * T) + 0.00179 * sin(350.74 + 445267.1142 * T) + 0.00178 * sin(231.19 + 20.2 * T));
  }
  const ayanamsa = t => 23.8571 + 1.39697 * century(t); // Lahiri
  const starSun = t => turn(sun(t) - ayanamsa(t)), starMoon = t => turn(moon(t) - ayanamsa(t)), phase = t => turn(moon(t) - sun(t));
  // the moment near t when an angle that grows by `speed` degrees a day reaches `goal`
  function when(angle, goal, t, speed) { for (let i = 0; i < 12; i++) { const step = near(goal - angle(t)) / speed; t += step; if (Math.abs(step) < 1e-5) break; } return t; }

  function light(day) { // sunrise and sunset, upper edge of the sun on the horizon
    const at = side => {
      let t = day + 0.5 + side * 0.25;
      for (let i = 0; i < 4; i++) {
        const T = century(t), l = sun(t), tilt = 23.43929 - 0.013 * T, dec = Math.asin(sin(tilt) * sin(l)) / RAD, ra = Math.atan2(cos(tilt) * sin(l), cos(l)) / RAD;
        const noon = day + 0.5 + IST - (LON + near(280.46646 + 36000.76983 * T - 0.00569 - ra)) / 360;
        t = noon + side * Math.acos((sin(-0.833) - sin(LAT) * sin(dec)) / (cos(LAT) * cos(dec))) / RAD / 360;
      }
      return t;
    };
    return [at(-1), at(1)];
  }
  const memo = f => { const kept = new Map(); return k => { if (!kept.has(k)) kept.set(k, f(k)); return kept.get(k); }; };
  const sunTimes = memo(light), rise = d => sunTimes(d)[0], set = d => sunTimes(d)[1];
  const dayOf = t => { const d = Math.floor(t); return t < rise(d) ? d - 1 : d; }; // the day runs from sunrise to sunrise

  // Lunar months, new moon to new moon, numbered from Chaitra = 0
  const month = memo(n => {
    const at = k => when(phase, 0, 10962.99 + k * 29.530588, 12.19), start = at(n), end = at(n + 1), a = Math.floor(starSun(start) / 30), b = Math.floor(starSun(end) / 30);
    return { start, end, name: (a + 1) % 12, extra: a === b };
  });
  const monthAt = t => { let n = Math.floor((t - 10962.99) / 29.530588) - 1; while (month(n).end <= t) n++; return month(n); };
  const tithiStart = (m, k) => k === 0 ? m.start : k === 30 ? m.end : when(phase, k * 12, m.start + k * 0.98435, 12.19);

  const pieces = (from, to, angle, size, count, speed) => { // the tithis or stars that pass between two moments
    const out = []; let t = from, k = Math.floor(angle(t) / size);
    while (t < to) { const end = when(angle, ((k + 1) % count) * size, t + near((k + 1) * size - angle(t)) / speed, speed); out.push({ k, from: t, end }); t = end + 1e-4; k = (k + 1) % count; }
    return out;
  };

  // Which part of the day must have the tithi for the festival to fall on that day
  const span = { sunrise: d => [rise(d), rise(d) + MIN], dawn: d => [rise(d) - 96 * MIN, rise(d)], evening: d => [set(d), set(d) + 144 * MIN] };
  const fifth = n => d => { const [a, b] = sunTimes(d), p = (b - a) / 5; return [a + n * p, a + (n + 1) * p]; };
  span.noon = span.latenoon = fifth(2); span.afternoon = fifth(3);
  span.morning = d => [rise(d) + 144 * MIN, rise(d) + 145 * MIN];
  span.forenoon = d => [rise(d), (rise(d) + set(d)) / 2];
  span.midnight = d => { const a = set(d), p = (rise(d + 1) - a) / 15; return [a + 7 * p, a + 8 * p]; };
  function festivalDay(m, tithi, part) {
    const a = tithiStart(m, tithi - 1), b = tithiStart(m, tithi); let best = dayOf(a), most = 0;
    for (let d = Math.floor(a) - 1; d <= Math.floor(b) + 1; d++) { const [x, y] = span[part](d), shared = Math.min(b, y) - Math.max(a, x); if (shared > most + 1e-4) { most = shared; best = d; } if (part === 'forenoon' && most > 60 * MIN) break; }
    // Sri Rama Navami: when navami covers only part of midday on both days, the later day
    if (part === 'latenoon') { const [x, y] = span.noon(best), z = span.noon(best + 1)[0]; if (most < y - x - MIN && b > z) best++; }
    return best;
  }
  // Krishnashtami is the night with ashtami at midnight, or the next day when only that one joins ashtami with Rohini
  function krishnashtami(m) {
    const d = festivalDay(m, 23, 'midnight'), end = tithiStart(m, 23), rohini = t => Math.floor(starMoon(t) / (40 / 3)) === 3, [a, b] = span.midnight(d);
    return end > rise(d + 1) && !rohini((a + b) / 2) && rohini(end - MIN) ? d + 1 : d;
  }
  // month (Chaitra = 0), tithi 1-30 counted from the new moon, part of the day, name, its prayers in the app
  const LUNAR = [
    [0, 1, 'sunrise', 'ఉగాది', 'ugadi'], [0, 9, 'latenoon', 'శ్రీరామ నవమి', 'ramanavami'], [0, 15, 'sunrise', 'హనుమాన్ విజయోత్సవం', 'hanumajjayanti'],
    [1, 3, 'forenoon', 'అక్షయ తృతీయ', 'akshaya'], [1, 25, 'sunrise', 'హనుమజ్జయంతి', 'hanumajjayanti'], [3, 11, 'sunrise', 'తొలి ఏకాదశి'], [3, 15, 'sunrise', 'గురు పూర్ణిమ'],
    [4, 5, 'sunrise', 'నాగుల పంచమి', 'nagapanchami'], [4, 15, 'morning', 'రాఖీ పూర్ణిమ'], [5, 4, 'noon', 'వినాయక చవితి', 'vinayakachavithi'],
    [6, 1, 'sunrise', 'దేవీ నవరాత్రులు ప్రారంభం', 'navaratri'], [6, 8, 'sunrise', 'దుర్గాష్టమి', 'navaratri'], [6, 9, 'afternoon', 'మహర్నవమి', 'navaratri'], [6, 10, 'afternoon', 'విజయదశమి (దసరా)', 'navaratri'],
    [6, 18, 'sunrise', 'అట్లతద్ది'], [6, 29, 'dawn', 'నరక చతుర్దశి'], [6, 30, 'evening', 'దీపావళి', 'deepavali'], [7, 4, 'noon', 'నాగుల చవితి', 'nagulachavithi'], [7, 12, 'sunrise', 'క్షీరాబ్ధి ద్వాదశి'],
    [7, 15, 'sunrise', 'కార్తీక పూర్ణిమ'], [8, 6, 'sunrise', 'సుబ్రహ్మణ్య షష్ఠి', 'subrahmanya'], [10, 5, 'sunrise', 'వసంత పంచమి'], [10, 7, 'dawn', 'రథసప్తమి', 'rathasaptami'],
    [10, 29, 'midnight', 'మహాశివరాత్రి', 'shivaratri'], [11, 15, 'sunrise', 'హోలీ పూర్ణిమ'],
  ];
  const dayNumber = (y, m, d) => Date.UTC(y, m, d) / 864e5; // m counts from 0
  const festivals = memo(year => {
    const from = dayNumber(year, 0, 1), to = dayNumber(year + 1, 0, 1), found = new Map();
    const add = (d, name, id) => { if (d >= from && d < to) found.set(d, [...(found.get(d) || []), { name, id }]); };
    for (let m = monthAt(from - 35), i = 0; i < 16; i++, m = monthAt(m.end + 1)) {
      // Mukkoti: the bright ekadashi while the sun is in Dhanus; some years have none and some have two
      const eka = festivalDay(m, 11, 'sunrise'), s = starSun(rise(eka));
      if (s >= 240 && s < 270) add(eka, 'ముక్కోటి ఏకాదశి', 'mukkoti');
      if (m.extra) continue;
      for (const [name, tithi, part, title, id] of LUNAR) if (name === m.name) add(festivalDay(m, tithi, part), title, id);
      if (m.name === 4) add(krishnashtami(m), 'శ్రీ కృష్ణాష్టమి', 'krishnashtami');
      if (m.name === 4) { const full = festivalDay(m, 15, 'sunrise'); add(full - (full - 1) % 7, 'వరలక్ష్మీ వ్రతం', 'varalakshmi'); } // the Friday on or before the full moon
    }
    const enters = (goal, guess) => when(starSun, goal, guess, 0.9856);
    const makara = enters(270, from + 14), d = Math.floor(makara), pongal = makara < set(d) ? d : d + 1;
    add(pongal - 1, 'భోగి', 'sankranti'); add(pongal, 'మకర సంక్రాంతి', 'sankranti'); add(pongal + 1, 'కనుమ', 'sankranti');
    return found;
  });

  const GOOD = 'good', MIXED = 'mixed', BAD = 'bad';
  // The usual result of each tithi (Telugu lists agree on these; where they differ the more careful one is used)
  const RESULT = [null, [MIXED, 'మధ్యాహ్నం తర్వాత మంచిది'], [GOOD, 'ఏ పనికైనా సంతోషం'], [GOOD, 'సౌఖ్యం, కార్యసిద్ధి'], [MIXED, 'మధ్యాహ్నం తర్వాత మంచిది'], [GOOD, 'ధనలాభం, శుభం'], [MIXED, 'పగలు కలహం, రాత్రి మంచిది'], [GOOD, 'సౌకర్యం'],
    [BAD, 'కష్టం'], [BAD, 'ఖర్చు, శ్రమ'], [GOOD, 'విజయం'], [MIXED, 'సామాన్య ఫలితం'], [MIXED, 'భోజనం తర్వాత మంచిది'], [GOOD, 'జయం'], [BAD, 'మంచిది కాదు'], [GOOD, 'అన్నిటికీ శుభం']];
  const TITHI = ['పాడ్యమి', 'విదియ', 'తదియ', 'చవితి', 'పంచమి', 'షష్ఠి', 'సప్తమి', 'అష్టమి', 'నవమి', 'దశమి', 'ఏకాదశి', 'ద్వాదశి', 'త్రయోదశి', 'చతుర్దశి'];
  const STARS = ['అశ్విని', 'భరణి', 'కృత్తిక', 'రోహిణి', 'మృగశిర', 'ఆరుద్ర', 'పునర్వసు', 'పుష్యమి', 'ఆశ్లేష', 'మఖ', 'పుబ్బ', 'ఉత్తర', 'హస్త', 'చిత్త', 'స్వాతి', 'విశాఖ', 'అనూరాధ', 'జ్యేష్ఠ', 'మూల', 'పూర్వాషాఢ', 'ఉత్తరాషాఢ', 'శ్రవణం', 'ధనిష్ఠ', 'శతభిషం', 'పూర్వాభాద్ర', 'ఉత్తరాభాద్ర', 'రేవతి'];
  const VARJYAM = [50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, 20, 24, 20, 10, 10, 18, 16, 24, 30]; // sixtieths of the star's length; Mula also has 56
  const weekday = d => (d + 4) % 7; // Sunday = 0
  function judge(k, wd) {
    const n = k % 15 + 1;
    if (n >= 6 && n <= 12 && n + wd + 1 === 13) return [BAD, 'దగ్ధ యోగం, మంచిది కాదు'];
    return k === 29 ? [BAD, 'మంచిది కాదు'] : RESULT[n];
  }
  const tithiName = k => k === 14 ? 'పూర్ణిమ' : k === 29 ? 'అమావాస్య' : TITHI[k % 15];
  const day = memo(d => {
    const [a, b] = sunTimes(d), next = rise(d + 1), wd = weekday(d), m = monthAt(a), year = new Date(d * 864e5).getUTCFullYear();
    const tithis = pieces(a, next, phase, 12, 30, 12.19).map(p => { const [mark, why] = judge(p.k, wd); return { ...p, name: tithiName(p.k), mark, why }; });
    // a tithi that ends before noon shares the day with the next one
    const first = tithis[0], mark = first.end > (a + b) / 2 || tithis[1].mark === first.mark ? first.mark : MIXED;
    // the Telugu year changes at Ugadi
    let y = year; const ugadi = [...festivals(year)].find(([, f]) => f.some(x => x.id === 'ugadi'))[0]; if (d < ugadi) y--;
    return { d, wd, rise: a, set: b, next, month: m, year: ((y - 1987) % 60 + 60) % 60, bright: first.k < 15, tithis, mark, festivals: festivals(year).get(d) || [] };
  });
  function details(d) {
    const { rise: a, set: b, next, wd } = day(d), part = (n, of, from = a, to = b) => { const p = (to - from) / of; return [from + (n - 1) * p, from + n * p]; };
    const stars = pieces(a, next, starMoon, 40 / 3, 27, 13.176).map(p => ({ ...p, name: STARS[p.k] }));
    const varjyam = [];
    for (const s of stars) {
      const start = when(starMoon, s.k * 40 / 3, s.end - 1, 13.176), len = s.end - start;
      for (const g of s.k === 18 ? [20, 56] : [VARJYAM[s.k]]) { const x = start + len * g / 60; if (x >= a && x < next) varjyam.push([x, x + len * 4 / 60]); }
    }
    const dur = [[14], [9, 12], [4], [8], [6, 12], [4, 9], [1, 2]][wd].map(n => part(n, 15));
    if (wd === 2) dur.push(part(7, 15, b, next));
    if (wd === 6) dur.splice(0, 2, [dur[0][0], dur[1][1]]);
    return { stars, varjyam, durmuhurtam: dur, rahu: part([8, 2, 7, 5, 6, 4, 3][wd], 8), yama: part([5, 4, 3, 2, 1, 7, 6][wd], 8) };
  }
  return { day, details, dayNumber, festivals, moon, when, phase };
})();
