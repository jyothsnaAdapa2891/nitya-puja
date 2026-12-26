'use strict';
const VENKATESWARA = Object.entries({
  suprabhatam: 'వేంకటేశ్వర సుప్రభాతం', venkatesa: 'వేంకటేశ్వర స్తోత్రం', prapatti: 'వేంకటేశ్వర ప్రపత్తి', mangalasasanam: 'వేంకటేశ్వర మంగళాశాసనం',
  venkatesa12: 'వేంకటేశ ద్వాదశనామ స్తోత్రం', venkatesakaravalamba: 'వేంకటేశ కరావలంబ స్తోత్రం', vajrakavacham: 'వేంకటేశ్వర వజ్రకవచ స్తోత్రం',
  venkatesa108: 'వేంకటేశ్వర అష్టోత్తర శతనామ స్తోత్రం', venkatesa108n: 'వేంకటేశ్వర అష్టోత్తర శతనామావళి',
}).map(([text, name]) => ({ id: 'venkateswara/' + text, text, name }));
// Harathi songs: the Telugu ones by deity, then the Sanskrit mangalams
const HARATHULU = [
  ['vinayakaharathi', 'శ్రీ శంభుతనయునకు', 'వినాయకుడు – వినాయక చవితి హారతి'],
  ['harathi', 'క్షీరాబ్ధి కన్యకకు', 'మహాలక్ష్మి – అన్నమాచార్య'],
  ['lalitaharathi', 'లలితా మంగళహారతి', 'లలితా దేవి'],
  ['vengamamba', 'ముత్యాల హారతి', 'శ్రీ పన్నగాద్రి వర – తరిగొండ వెంగమాంబ'],
  ['govindaharathi', 'మంగళము గోవిందునకు', 'వేంకటేశ్వర స్వామి – అన్నమాచార్య'],
  ['sumukha', 'సుముఖ మంగళము', 'వేంకటేశ్వర స్వామి – అన్నమాచార్య'],
  ['ramaharathi', 'రామచంద్రాయ జనకరాజజా', 'శ్రీరాముడు – రామదాసు'],
  ['patikiharathi', 'పతికి హారతీ రే సీతా', 'శ్రీరాముడు – త్యాగరాజు'],
  ['patikimangala', 'పతికి మంగళ హారతిరే', 'శ్రీరాముడు – త్యాగరాజు'],
  ['janaki', 'జానకీ నాయక నీకు', 'శ్రీరాముడు – త్యాగరాజు'],
  ['maramachandra', 'మా రామచంద్రునికి', 'శ్రీరాముడు – త్యాగరాజు'],
  ['jayamangalam1', 'జయ మంగళం – మంగళం అవని సుతా', 'శ్రీరాముడు – త్యాగరాజు'],
  ['jayamangalam2', 'జయ మంగళం – మా రామచంద్రునకు', 'శ్రీరాముడు – త్యాగరాజు'],
  ['jayamangalam3', 'జయ మంగళం – కరుణా రసాక్షాయ', 'శ్రీరాముడు – త్యాగరాజు'],
  ['sobhane', 'శోభానే శోభానే', 'శ్రీరాముడు – త్యాగరాజు'],
  ['adhyatma', 'మంగళం శుభమంగళం', 'శ్రీరాముడు – అధ్యాత్మ రామాయణ కీర్తన'],
  ['makulamuna', 'మా కులమున కిహ పరమొసగిన', 'శ్రీ కృష్ణుడు – త్యాగరాజు'],
  ['namarupa', 'నీ నామ రూపములకు', 'శ్రీహరి – త్యాగరాజు'],
  ['jagadeesa', 'ఓం జయ జగదీశ హరే', 'విష్ణువు – హిందీ హారతి'],
  ['ganapatimangalam', 'గణపతి మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
  ['shivamangalam', 'శివ మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
  ['venkatesamangalam', 'వేంకటేశ మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
  ['ramamangalam', 'భద్రాద్రి రామ మంగళాశాసనం', 'సంస్కృత శ్లోకాలు'],
  ['narasimhamangalam', 'లక్ష్మీనృసింహ మంగళం', 'సంస్కృత శ్లోకాలు'],
  ['hanumanmangalam', 'హనుమాన్ మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
  ['skandamangalam', 'సుబ్రహ్మణ్య మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
  ['navagrahamangalam', 'నవగ్రహ మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
  ['raghavendramangalam', 'రాఘవేంద్ర మంగళాష్టకం', 'సంస్కృత శ్లోకాలు'],
].map(([text, name, sub]) => ({ id: 'harathulu/' + text, text, name, sub }));
const PRAYERS = [
  { id: 'vishnu', name: 'విష్ణు సహస్రనామం' },
  { id: 'hanuman', name: 'హనుమాన్ చాలీసా' },
  { id: 'lalita', name: 'లలితా సహస్రనామం' },
  { id: 'kanakadhara', name: 'కనకధారా స్తోత్రం' },
  { id: 'mahalakshmi', name: 'మహాలక్ష్మ్యష్టకం' },
  { id: 'lakshmi108', name: 'లక్ష్మీ అష్టోత్తర శతనామ స్తోత్రం' },
  { id: 'gita', name: 'భగవద్గీత', sub: '18 అధ్యాయాలు' },
  { id: 'sankata', name: 'సంకటనాశన గణేశ స్తోత్రం' },
  { id: 'runa', name: 'ఋణ విమోచన గణేశ స్తోత్రం' },
  { id: 'panchamukha', name: 'శివ పంచముఖ ధ్యానం' },
  { id: 'panchakshara', name: 'శివ పంచాక్షర స్తోత్రం' },
  { id: 'govindanamalu', name: 'గోవింద నామాలు' },
  { id: 'venkateswara', name: 'వేంకటేశ్వర స్వామి పూజ', sub: 'సుప్రభాతం, స్తోత్రాలు, 108 నామాలు', items: VENKATESWARA, back: '' },
  { id: 'manjari', name: 'సర్వదేవతా స్తోత్ర మంజరి', sub: 'దేవతల వారీగా స్తోత్రాలు', items: [], back: '' }, // filled from MANJARI
  // The song's writer is not known, so its words stay on Wikisource (a fixed copy of the page) until they are typed from the family's book
  { id: 'manidvipasong', name: 'మణిద్వీప వర్ణన', sub: 'తెలుగు పాట – ఇంటర్నెట్ కావాలి', link: 'https://te.m.wikisource.org/w/index.php?oldid=447672' },
  { id: 'manidvipa', name: 'మణిద్వీప వర్ణన', sub: 'దేవీభాగవతం – సంస్కృత శ్లోకాలు' },
  { id: 'harathulu', name: 'మంగళ హారతి పాటలు', sub: 'దేవతల మంగళ హారతులు, మంగళాష్టకాలు', items: HARATHULU, back: '' },
];
const GITA = [
  'గీతా ధ్యానం', 'అర్జునవిషాదయోగః', 'సాంఖ్యయోగః', 'కర్మయోగః', 'జ్ఞానయోగః', 'కర్మసన్న్యాసయోగః', 'ధ్యానయోగః', 'జ్ఞానవిజ్ఞానయోగః', 'అక్షరబ్రహ్మయోగః', 'రాజవిద్యా రాజగుహ్యయోగః', 'విభూతియోగః', 'విశ్వరూపదర్శనయోగః', 'భక్తియోగః', 'క్షేత్రక్షేత్రజ్ఞవిభాగయోగః', 'గుణత్రయవిభాగయోగః', 'పురుషోత్తమయోగః', 'దైవాసురసంపద్విభాగయోగః', 'శ్రద్ధాత్రయవిభాగయోగః', 'మోక్షసన్న్యాసయోగః',
].map((yoga, n) => ({ id: 'gita-' + n, n, name: n ? `అధ్యాయం ${n}` : yoga, sub: n ? yoga : '', title: n ? `అధ్యాయం ${n} – ${yoga}` : yoga }));

// Festivals and their prayers, in the order of "సర్వదేవతా స్తోత్ర మంజరి" pages 13-14
const NAMES = {
  annapurna: 'అన్నపూర్ణాష్టకం', surya108: 'సూర్య అష్టోత్తరం', surya: 'సూర్య స్తోత్రం',
  linga: 'లింగాష్టకం', bilva: 'బిల్వాష్టకం', markandeya: 'మార్కండేయ స్తోత్రం', mrityunjaya: 'మహామృత్యుంజయ స్తోత్రం',
  lakshmi108: 'లక్ష్మీ అష్టోత్తర శతనామ స్తోత్రం', lakshmi1000: 'లక్ష్మీ సహస్రనామ స్తోత్రం', lakshmi108n: 'లక్ష్మీ అష్టోత్తర శతనామావళి',
  rama108: 'శ్రీరామ అష్టోత్తరం', rama8: 'రామాష్టకం', ramaraksha: 'శ్రీరామరక్షా స్తోత్రం', rama108n: 'రామాష్టోత్తర శతనామావళి',
  hanuman12: 'హనుమత్ ద్వాదశనామములు', manyu: 'మన్యు సూక్తం', hanumatsuktam: 'హనుమత్ సూక్తం', badabanala: 'హనుమత్ బడబానల స్తోత్రం', hanuman: 'హనుమాన్ చాలీసా', anjaneya108n: 'ఆంజనేయాష్టోత్తర శతనామావళి',
  mahalakshmi: 'మహాలక్ష్మ్యష్టకం', lakshmi12: 'లక్ష్మీ ద్వాదశ నామ స్తోత్రం', lakshmistuti: 'లక్ష్మీ స్తుతి', srisuktam: 'శ్రీ సూక్తం', kanakadhara: 'కనకధారా స్తోత్రం',
  navanaga: 'నవనాగ నామ స్తోత్రం', sarpa: 'సర్ప ప్రార్థన', sarpasuktam: 'సర్ప సూక్తం', naga108n: 'నాగేంద్రాష్టోత్తర శతనామావళి',
  kubera108n: 'కుబేర అష్టోత్తర శతనామావళి', bhusuktam: 'భూ సూక్తం', nilasuktam: 'నీళా సూక్తం',
  krishna8a: 'కృష్ణాష్టక స్తోత్రం', krishna8b: 'కృష్ణాష్టకం', govinda8: 'గోవిందాష్టకం', gopala: 'గోపాల స్తుతి', krishna108: 'కృష్ణ అష్టోత్తరం',
  ganapatidhyanam: 'గణపతి ధ్యానం', siddhivinayaka: 'సిద్ధి వినాయక ప్రార్థన', runa: 'ఋణ విమోచన గణేశ స్తోత్రం', gananayaka: 'గణనాయకాష్టకం',
  saraswatiprarthana: 'సరస్వతీ ప్రార్థన', sharada: 'శారదా స్తోత్రం', saraswatisuktam: 'సరస్వతీ సూక్తం', saraswati: 'సరస్వతీ స్తోత్రం', saraswatistuti: 'సరస్వతీ స్తుతి', saraswati108: 'సరస్వత్యష్టోత్తర శతనామ స్తోత్రం',
  navadurga: 'నవదుర్గా స్తుతి', durgasuktam: 'దుర్గా సూక్తం', durga8: 'దుర్గాష్టకం', durga7: 'దుర్గా సప్తశ్లోకీ', durgaapad: 'దుర్గా ఆపదుద్ధారాష్టకం', durgaarjuna: 'అర్జునకృత దుర్గా స్తుతి', durga108n: 'దుర్గా అష్టోత్తర శతనామావళి',
  lalita5: 'లలితా పంచకం', lalitastuti: 'లలితా స్తుతి', manidvipa: 'మణిద్వీప వర్ణన', lalita108n: 'లలితాష్టోత్తర శతనామావళి',
  skanda16: 'సుబ్రహ్మణ్య షోడశ నామ స్తోత్రం', skanda5: 'సుబ్రహ్మణ్య పంచరత్న స్తోత్రం', skanda: 'సుబ్రహ్మణ్య స్తోత్రం', karavalamba: 'సుబ్రహ్మణ్య కరావలంబ స్తోత్రం', skanda108n: 'సుబ్రహ్మణ్యాష్టోత్తర శతనామావళి', valli108n: 'వల్ల్యష్టోత్తర శతనామావళి', devasena108n: 'దేవసేనాష్టోత్తర శతనామావళి',
  gajendra: 'గజేంద్ర మోక్షణం', vishnu28: 'విష్ణు అష్టావింశతి నామ స్తోత్రం', ranganatha: 'రంగనాథాష్టకం', achyuta: 'అచ్యుతాష్టకం', madhura: 'మధురాష్టకం', panduranga: 'పాండురంగాష్టకం', vishnu: 'విష్ణు సహస్రనామం', ashtakshari: 'అష్టాక్షరీ మంత్రం', dvadashakshari: 'నారాయణ ద్వాదశాక్షరీ మంత్రం', vishnu108n: 'విష్ణు అష్టోత్తర శతనామావళి',
};
const SUBS = { manidvipa: 'దేవీభాగవతం – సంస్కృత శ్లోకాలు' };
const FESTIVALS = [
  ['sankranti', 'సంక్రాంతి', 'annapurna'],
  ['rathasaptami', 'రథసప్తమి', 'surya108 surya'],
  ['shivaratri', 'మహాశివరాత్రి', 'linga bilva markandeya mrityunjaya'],
  ['ugadi', 'ఉగాది', 'lakshmi108 lakshmi1000'],
  ['ramanavami', 'శ్రీరామ నవమి', 'rama108 rama8 ramaraksha rama108n'],
  ['hanumajjayanti', 'హనుమజ్జయంతి', 'hanuman12 manyu hanumatsuktam badabanala hanuman anjaneya108n'],
  ['akshaya', 'అక్షయ తృతీయ', 'mahalakshmi lakshmi12 lakshmistuti srisuktam kanakadhara lakshmi108 lakshmi108n'],
  ['nagapanchami', 'నాగుల పంచమి', 'navanaga sarpa sarpasuktam naga108n'],
  ['varalakshmi', 'వరలక్ష్మీ వ్రతం', 'lakshmi12 lakshmi108 lakshmi1000 lakshmi108n kubera108n bhusuktam nilasuktam'],
  ['krishnashtami', 'శ్రీ కృష్ణాష్టమి', 'krishna8a krishna8b govinda8 gopala krishna108'],
  ['vinayakachavithi', 'వినాయక చవితి', 'ganapatidhyanam siddhivinayaka runa gananayaka'],
  ['navaratri', 'దేవీ నవరాత్రులు', 'saraswatiprarthana sharada saraswatisuktam saraswati saraswatistuti saraswati108 navadurga durgasuktam durga8 durga7 durgaapad durgaarjuna durga108n lalita5 lalitastuti manidvipa lalita108n'],
  ['deepavali', 'దీపావళి', 'lakshmi12 lakshmi108 lakshmi1000 lakshmi108n kubera108n'],
  ['nagulachavithi', 'నాగుల చవితి', 'navanaga sarpa sarpasuktam naga108n'],
  ['subrahmanya', 'సుబ్రహ్మణ్య షష్ఠి', 'skanda16 skanda5 skanda karavalamba skanda108n valli108n devasena108n'],
  ['mukkoti', 'ముక్కోటి ఏకాదశి', 'gajendra vishnu28 ranganatha achyuta madhura panduranga vishnu ashtakshari dvadashakshari vishnu108n'],
].map(([id, name, ids]) => ({ id: 'pandugalu/' + id, name, items: ids.split(' ').map(x => ({ id: `pandugalu/${id}/${x}`, text: x, name: NAMES[x], sub: SUBS[x] })) }));

// The book by deity: the Ganapati chapter in the order of page 15, the rest from pages 13-14 and 319
Object.assign(NAMES, {
  sankata: 'సంకటనాశన గణేశ స్తోత్రం', ganapati16: 'షోడశ గణపతి నామ స్తోత్రం', ganesha5: 'గణేశ పంచరత్నం', ganapatisuktam: 'గణపతి సూక్తం',
  ganapati108: 'విఘ్నేశ్వర అష్టోత్తర శతనామ స్తోత్రం', ganapati108n: 'విఘ్నేశ్వర అష్టోత్తర శతనామావళి',
  gakara108: 'గకార గణపతి అష్టోత్తర శతనామ స్తోత్రం', gakara108n: 'గకార గణపతి అష్టోత్తర శతనామావళి', gita7: 'సప్తశ్లోకీ గీత',
});
const MANJARI = [
  ['ganapati', 'గణపతి', 'ganapatidhyanam siddhivinayaka ganapati16 ganesha5 sankata runa ganapatisuktam gananayaka ganapati108 ganapati108n gakara108 gakara108n'],
  ['surya', 'సూర్యుడు', 'surya108 surya'],
  ['shiva', 'శివుడు', 'linga bilva markandeya mrityunjaya'],
  ['vishnu', 'విష్ణువు', 'vishnu28 ranganatha achyuta madhura panduranga vishnu ashtakshari dvadashakshari gajendra vishnu108n'],
  ['rama', 'శ్రీరాముడు', 'rama108 rama8 ramaraksha rama108n'],
  ['krishna', 'శ్రీ కృష్ణుడు', 'krishna8a krishna8b govinda8 gopala krishna108 gita7'],
  ['hanuman', 'ఆంజనేయ స్వామి', 'hanuman12 manyu hanumatsuktam badabanala hanuman anjaneya108n'],
  ['lakshmi', 'లక్ష్మీ దేవి, కుబేరుడు', 'mahalakshmi lakshmi12 lakshmistuti srisuktam kanakadhara lakshmi108 lakshmi1000 lakshmi108n bhusuktam nilasuktam kubera108n'],
  ['saraswati', 'సరస్వతీ దేవి', 'saraswatiprarthana sharada saraswatisuktam saraswati saraswatistuti saraswati108'],
  ['durga', 'దుర్గా దేవి, అన్నపూర్ణ', 'navadurga durgasuktam durga8 durga7 durgaapad durgaarjuna durga108n annapurna'],
  ['lalita', 'లలితా దేవి', 'lalita5 lalitastuti manidvipa lalita108n'],
  ['subrahmanya', 'సుబ్రహ్మణ్య స్వామి', 'skanda16 skanda5 skanda karavalamba skanda108n valli108n devasena108n'],
  ['naga', 'నాగ దేవత', 'navanaga sarpa sarpasuktam naga108n'],
].map(([id, name, ids]) => ({ id: 'manjari/' + id, name, back: 'manjari', items: ids.split(' ').map(x => ({ id: `manjari/${id}/${x}`, text: x, name: NAMES[x], sub: SUBS[x] })) }));
PRAYERS.find(p => p.id === 'manjari').items = MANJARI;

const view = document.getElementById('view'), player = document.getElementById('player');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const button = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
const go = id => { savePlace(); location.hash = id ? '#' + id : '#'; };

const SIZES = [18, 20, 22, 25, 28, 32, 36];
let size = 2;
try { const s = localStorage.getItem('size'); if (s !== null && SIZES[+s]) size = +s; } catch {}
const applySize = () => document.documentElement.style.setProperty('--read', SIZES[size] + 'px');

// A prayer shows once the app has its words or a recording of it
const ready = p => p.items || p.id === 'gita' || TEXTS[p.text || p.id] || AUDIO.has(p.text || p.id);

function tabs(title) {
  const nav = el('nav', 'tabs');
  for (const [name, id] of [['నిత్య పూజ', ''], ['పండుగలు', 'pandugalu'], ['క్యాలెండర్', 'calendar']]) {
    const b = button('tab', name, () => go(id));
    if (name === title) b.setAttribute('aria-current', 'page');
    nav.append(b);
  }
  return nav;
}

// Opens a page outside the app; the phone shows it over the app with its own close button
const outside = (p, text) => { const a = el('a', 'item', text); a.href = p.link; a.target = '_blank'; a.rel = 'noopener'; return a; };

function list(title, items, back) {
  const box = el('div', 'list');
  if (back != null) box.append(button('home', '‹ వెనుకకు', () => go(back)), el('h1', '', title));
  else box.append(tabs(title));
  const ul = el('ul');
  for (const p of items.filter(p => p.link || ready(p))) {
    const b = ready(p) ? button('item', p.name, () => go(p.id)) : outside(p, p.name);
    if (p.sub) b.append(el('small', '', p.sub));
    const li = el('li'); li.append(b); ul.append(li);
  }
  box.append(ul); return box;
}

function reader(p) {
  const box = el('div', 'read'), bar = el('div', 'bar'), art = el('article'), text = p.text || p.id;
  const less = button('size', 'అ−', () => resize(-1)), more = button('size', 'అ+', () => resize(1));
  less.setAttribute('aria-label', 'అక్షరాలు చిన్నవి'); more.setAttribute('aria-label', 'అక్షరాలు పెద్దవి');
  const mark = () => { less.disabled = size === 0; more.disabled = size === SIZES.length - 1; };
  function resize(d) {
    // keep the verse being read in place while the letters change size
    const top = bar.getBoundingClientRect().bottom, at = [...art.children].find(c => c.getBoundingClientRect().bottom > top);
    const before = at && at.getBoundingClientRect().top;
    size = Math.min(SIZES.length - 1, Math.max(0, size + d));
    applySize(); mark();
    if (at) scrollBy(0, at.getBoundingClientRect().top - before);
    try { localStorage.setItem('size', size); } catch {}
  }
  mark();
  bar.append(button('back', '‹ వెనుకకు', () => go(p.n != null ? 'gita' : p.id.split('/').slice(0, -1).join('/'))));
  if (AUDIO.has(text)) bar.append(button('play', '▶ వినండి', () => play(p, text)));
  bar.append(less, more);
  art.append(el('h1', '', p.title || p.name));
  if (p.sub && p.n == null) art.append(el('p', 'about', p.sub));
  if (!TEXTS[text]) art.append(p.link ? outside(p, 'పాట చదవండి') : el('p', 'about', 'ఇది వినడానికి మాత్రమే.'));
  for (const b of TEXTS[text] || []) {
    if (b.t === 'h') art.append(el('h2', '', b.x));
    else if (b.t === 's') art.append(el('p', 'who', b.x));
    else if (b.t === 'n') art.append(el('p', 'note', '(' + b.x + ')'));
    else { const lines = b.x.split('\n'), v = el('div', lines.length === 1 && b.x.length > 90 ? 'verse prose' : 'verse'); for (const l of lines) v.append(el('div', '', l.replace(/ (?=\|)|(?<=\|\|) (?=[౦-౯])/g, '\u00a0').replace(/”(?=[ఀ-౿])/g, '”\u2060'))); art.append(v); }
  }
  const next = p.n != null && GITA[p.n + 1];
  if (next) art.append(button('next', `${next.name} ›`, () => go(next.id)));
  box.append(bar, art); return box;
}

const sound = document.getElementById('sound'), hint = document.getElementById('player-title');
function play(p, text) {
  hint.textContent = p.title || p.name;
  sound.src = `audio/${text}.m4a?v=${AUDIO.get(text)}`; // AUDIO is in recordings.js
  sound.play().catch(() => {});
  player.hidden = false; document.body.classList.add('playing');
}
sound.onerror = () => { if (!player.hidden) hint.textContent = 'వినడానికి ఇంటర్నెట్ కావాలి. చదవడానికి అవసరం లేదు.'; };
function stop() { player.hidden = true; sound.pause(); sound.removeAttribute('src'); sound.load(); document.body.classList.remove('playing'); }
document.getElementById('stop').onclick = stop;

// keep the screen on while a prayer is open
let lock = null, reading = false;
async function awake() {
  try {
    if (reading && !lock && document.visibilityState === 'visible' && navigator.wakeLock) {
      lock = await navigator.wakeLock.request('screen'); lock.onrelease = () => { lock = null; };
    } else if (!reading && lock) await lock.release();
  } catch {}
}
document.addEventListener('visibilitychange', awake);

// Long prayers reopen at the verse where she stopped; finishing one, or going back to the top, starts it over
// A place is a verse, or a single line in the 108 names and other long passages
const spots = art => [...art.children].flatMap(c => c.children.length > 4 ? [...c.children] : [c]);
const verseAtTop = art => {
  const top = view.querySelector('.bar').getBoundingClientRect().bottom + 9;
  return spots(art).findIndex(c => c.getBoundingClientRect().bottom > top);
};
const isLong = art => art.offsetHeight > innerHeight * 4;
let open = null, saving = 0;
function savePlace() {
  clearTimeout(saving); saving = 0;
  if (!open) return;
  const art = view.querySelector('article'), last = [...art.querySelectorAll('.verse')].pop();
  if (!last || !isLong(art)) return;
  const i = verseAtTop(art);
  const done = last.getBoundingClientRect().bottom <= innerHeight;
  try { if (done || i < 1) localStorage.removeItem('place:' + open); else localStorage.setItem('place:' + open, i + '/' + spots(art).length); } catch {}
}
function returnToPlace() {
  let place = null;
  try { place = localStorage.getItem('place:' + open); } catch {}
  const art = view.querySelector('article'), all = spots(art), [i, n] = (place || '').split('/').map(Number);
  if (!place || n !== all.length || !isLong(art)) return;
  scrollTo(0, scrollY + all[i].getBoundingClientRect().top - view.querySelector('.bar').offsetHeight - 8);
}
addEventListener('scroll', () => { if (open && !saving) saving = setTimeout(savePlace, 200); }, { passive: true });
addEventListener('pagehide', savePlace);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') savePlace(); });

// Telugu calendar: #calendar is this month, then #calendar/2027, #calendar/2027-01 and #calendar/2027-01-15. The days come from calendar.js
const WEEK = ['ఆది', 'సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని'];
const MONTHS = ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'];
const MASAM = ['చైత్రం', 'వైశాఖం', 'జ్యేష్ఠం', 'ఆషాఢం', 'శ్రావణం', 'భాద్రపదం', 'ఆశ్వయుజం', 'కార్తీకం', 'మార్గశిరం', 'పుష్యం', 'మాఘం', 'ఫాల్గుణం'];
const YEARS = 'ప్రభవ విభవ శుక్ల ప్రమోదూత ప్రజోత్పత్తి ఆంగీరస శ్రీముఖ భావ యువ ధాత ఈశ్వర బహుధాన్య ప్రమాథి విక్రమ వృష చిత్రభాను స్వభాను తారణ పార్థివ వ్యయ సర్వజిత్తు సర్వధారి విరోధి వికృతి ఖర నందన విజయ జయ మన్మథ దుర్ముఖి హేవిళంబి విళంబి వికారి శార్వరి ప్లవ శుభకృతు శోభకృతు క్రోధి విశ్వావసు పరాభవ ప్లవంగ కీలక సౌమ్య సాధారణ విరోధికృతు పరీధావి ప్రమాదీచ ఆనంద రాక్షస నల పింగళ కాళయుక్తి సిద్ధార్థి రౌద్రి దుర్మతి దుందుభి రుధిరోద్గారి రక్తాక్షి క్రోధన అక్షయ'.split(' ');
const MARK = { good: ['✓', 'మంచి రోజు'], mixed: ['~', 'మధ్యస్థం'], bad: ['✕', 'మంచిది కాదు'] };
const today = () => Math.floor(Date.now() / 864e5 + 5.5 / 24); // the date in India
const dateOf = d => { const x = new Date(d * 864e5); return [x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()]; };
const two = n => String(n).padStart(2, '0');
const monthId = (y, m) => { const d = new Date(Date.UTC(y, m, 1)); return `calendar/${d.getUTCFullYear()}-${two(d.getUTCMonth() + 1)}`; };
const dayId = d => { const [y, m, n] = dateOf(d); return `calendar/${y}-${two(m + 1)}-${two(n)}`; };
const masam = m => (m.extra ? 'అధిక ' : '') + MASAM[m.name];
const FIRST = 2020, LAST = 2099;

function clock(t, d) { // [part of the day, 7:39], said the way she would say it
  const all = Math.floor(t * 1440 + 1e-6), min = all - d * 1440, h = Math.floor(min / 60) % 24, late = min >= 1440 ? 'మరుసటి రోజు ' : '';
  return [late + (h < 3 ? 'రాత్రి' : h < 6 ? 'తెల్లవారుజామున' : h < 12 ? 'ఉదయం' : h < 16 ? 'మధ్యాహ్నం' : h < 19 ? 'సాయంత్రం' : 'రాత్రి'), `${h % 12 || 12}:${two(all % 60)}`];
}
const said = (t, d) => clock(t, d).join(' ');
function between([a, b], d) { const x = clock(a, d), y = clock(b, d); return `${x.join(' ')} నుండి ${x[0] === y[0] ? y[1] : y.join(' ')} వరకు`; }

const stepper = (title, open, before, after, names) => {
  const row = el('div', 'stepper'), a = button('step', '‹', before), b = button('step', '›', after), t = open ? button('step-title', title, open) : el('h1', 'step-title', title);
  a.setAttribute('aria-label', names[0]); b.setAttribute('aria-label', names[1]); a.disabled = !before; b.disabled = !after;
  row.append(a, t, b); return row;
};

function monthPage(y, m) {
  const box = el('div', 'list'), first = Panchangam.dayNumber(y, m, 1), last = Panchangam.dayNumber(y, m + 1, 1) - 1, now = today(), t = Panchangam.day(now), card = el('div', 'month');
  const todayButton = button('item today', `ఈ రోజు – ${t.tithis[0].end < now + 0.5 ? t.tithis[0].name + ', ' + t.tithis[1].name : t.tithis[0].name}`, () => go(dayId(now)));
  todayButton.append(el('small', '', [...t.festivals.map(f => f.name), MARK[t.mark][1]].join(', ')));
  box.append(tabs('క్యాలెండర్'), todayButton);
  card.append(stepper(`${MONTHS[m]} ${y} ▾`, () => go('calendar/' + y), y === FIRST && m === 0 ? null : () => go(monthId(y, m - 1)), y === LAST && m === 11 ? null : () => go(monthId(y, m + 1)), ['ముందు నెల', 'తర్వాత నెల']));
  const a = Panchangam.day(first), b = Panchangam.day(last), names = [];
  for (let d = first; d <= last; d++) { const n = masam(Panchangam.day(d).month); if (!names.includes(n)) names.push(n); }
  card.append(el('p', 'masam', `${names.join(' – ')}\nశ్రీ ${a.year === b.year ? YEARS[a.year] : YEARS[a.year] + ' – ' + YEARS[b.year]} నామ సంవత్సరం`));
  const grid = el('div', 'grid');
  for (const w of WEEK) grid.append(el('span', 'week', w));
  const feasts = el('ul');
  for (let d = first; d <= last; d++) {
    const x = Panchangam.day(d), n = d - first + 1, name = x.tithis[0].name, c = button(`day ${x.festivals.length ? 'feast' : x.mark}`, '', () => go(dayId(d)));
    c.append(el('b', '', n), el('i', '', x.festivals.length ? '★' : MARK[x.mark][0]), el('span', name.length > 7 ? 'long' : '', name));
    c.setAttribute('aria-label', [`${n} ${MONTHS[m]}`, name, ...x.festivals.map(f => f.name), MARK[x.mark][1]].join(', '));
    if (d === first) c.style.gridColumnStart = x.wd + 1;
    if (d === now) c.setAttribute('aria-current', 'date');
    grid.append(c);
    if (x.festivals.length) { const li = el('li'), f = button('item', x.festivals.map(f => f.name).join(', '), () => go(dayId(d))); f.append(el('small', '', `${n} ${MONTHS[m]}, ${WEEK[x.wd]}వారం`)); li.append(f); feasts.append(li); }
  }
  const key = el('p', 'key');
  for (const [cls, sign, name] of [...Object.entries(MARK).map(([k, v]) => [k, ...v]), ['feast', '★', 'పండుగ']]) { const s = el('span'); s.append(el('i', cls, sign), ' ' + name); key.append(s); }
  card.append(grid, key); box.append(card);
  if (feasts.children.length) box.append(el('h2', '', 'ఈ నెల పండుగలు'), feasts);
  return box;
}

function yearPage(y) {
  const box = el('div', 'list'), card = el('div', 'month'), grid = el('div', 'months');
  card.append(stepper(String(y), null, y > FIRST ? () => go('calendar/' + (y - 1)) : null, y < LAST ? () => go('calendar/' + (y + 1)) : null, ['ముందు సంవత్సరం', 'తర్వాత సంవత్సరం']));
  MONTHS.forEach((name, m) => grid.append(button('', name, () => go(monthId(y, m)))));
  card.append(grid); box.append(tabs('క్యాలెండర్'), card); return box;
}

function dayPage(d) {
  const x = Panchangam.day(d), more = Panchangam.details(d), [y, m, n] = dateOf(d), box = el('div', 'read'), bar = el('div', 'bar'), art = el('article', 'panchangam');
  const before = button('size', '‹', () => go(dayId(d - 1))), after = button('size', '›', () => go(dayId(d + 1)));
  before.setAttribute('aria-label', 'ముందు రోజు'); after.setAttribute('aria-label', 'తర్వాత రోజు');
  before.disabled = y === FIRST && m === 0 && n === 1; after.disabled = y === LAST && m === 11 && n === 31;
  bar.append(button('back', '‹ నెల', () => go(monthId(y, m))), before, after);
  art.append(el('h1', '', `${WEEK[x.wd]}వారం\n${n} ${MONTHS[m]} ${y}`), el('p', 'about', `${masam(x.month)}, ${x.bright ? 'శుక్ల' : 'కృష్ణ'} పక్షం\nశ్రీ ${YEARS[x.year]} నామ సంవత్సరం`));
  for (const f of x.festivals) {
    const known = FESTIVALS.find(z => z.id === 'pandugalu/' + f.id);
    art.append(el('p', 'badge feast', '★ ' + f.name));
    if (known && f === x.festivals.find(z => z.id === f.id)) art.append(button('next prayers', `${known.name} ప్రార్థనలు ›`, () => go(known.id)));
  }
  art.append(el('p', 'badge ' + x.mark, (x.festivals.length ? 'కొత్త పనులకు: ' : '') + MARK[x.mark].join(' ')));
  const part = (title, rows) => { const s = el('section'); s.append(el('h2', '', title)); for (const [name, text, mark] of rows) { const r = el('div', 'row' + (mark ? ' ' + mark : '')); r.append(el('b', '', name), el('span', '', text)); s.append(r); } art.append(s); };
  const until = (p, i, all) => p.end >= x.next ? (i ? `${said(all[i - 1].end, d)} నుండి` : 'రోజంతా') : (i ? 'ఆ తర్వాత ' : '') + `${said(p.end, d)} వరకు`;
  part('తిథి', x.tithis.map((p, i, all) => [p.name, `${until(p, i, all)}\n${p.why}`, p.mark]));
  part('నక్షత్రం', more.stars.map((p, i, all) => [p.name, until(p, i, all)]));
  part('ఈ సమయాల్లో మంచి పని మొదలుపెట్టకూడదు', [['రాహుకాలం', [more.rahu]], ['యమగండం', [more.yama]], ['దుర్ముహూర్తం', more.durmuhurtam], ['వర్జ్యం', more.varjyam]].map(([name, times]) => [name, times.map(t => between(t, d)).join('\n') || 'ఈ రోజు లేదు']));
  part('సూర్యుడు', [['సూర్యోదయం', said(x.rise, d)], ['సూర్యాస్తమయం', said(x.set, d)]]);
  art.append(el('p', 'about end', 'సమయాలు హైదరాబాద్‌కు. పెళ్ళి, గృహప్రవేశం వంటి ముహూర్తాలకు పంతులుగారిని అడగండి.'));
  box.append(bar, art); return box;
}

let shown = 0; // the day the open calendar page was drawn
function calendar(id) {
  const [y, m, d] = (id.split('/')[1] || '').split('-').map(Number), now = dateOf(shown = today());
  if (!(y >= FIRST && y <= LAST)) return monthPage(now[0], now[1]);
  if (!m) return yearPage(y);
  if (!d) return monthPage(y, Math.min(12, m) - 1);
  return dayPage(Panchangam.dayNumber(y, m - 1, d));
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && isCalendar(here) && shown !== today()) route(); });
const isCalendar = id => /^calendar(\/|$)/.test(id || '');

const ALL = [...PRAYERS.filter(p => p.id !== 'gita' && !p.items), ...VENKATESWARA, ...HARATHULU, ...GITA, ...[...FESTIVALS, ...MANJARI].flatMap(f => f.items)], scrolled = {};
let here = null;
function route() {
  const id = location.hash.slice(1), p = ALL.find(x => x.id === id && ready(x)), f = [...FESTIVALS, ...MANJARI, ...PRAYERS].find(x => x.id === id && x.items);
  if (here !== null && !reading) scrolled[here] = scrollY; // come back to the same place in a list
  clearTimeout(saving); saving = 0; open = null; // already saved: by now the phone may have jumped to the top
  stop();
  view.replaceChildren(p ? reader(p) : f ? list(f.name, f.items, f.back ?? 'pandugalu') : id === 'gita' ? list('భగవద్గీత', GITA, '')
    : isCalendar(id) ? calendar(id) : id === 'pandugalu' ? list('పండుగలు', FESTIVALS) : list('నిత్య పూజ', PRAYERS));
  document.title = p ? p.title || p.name : f ? f.name : isCalendar(id) ? 'క్యాలెండర్' : 'నిత్య పూజ';
  here = id; reading = !!p;
  scrollTo(0, p ? 0 : scrolled[id] || 0);
  if (p) { open = p.text || p.id; returnToPlace(); }
  awake();
}
addEventListener('hashchange', route);
history.scrollRestoration = 'manual';
applySize(); route();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
