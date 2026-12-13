// Rysowanie kafelków map (kod zamiast plików graficznych).
import { G, tile, beachCoins, evening } from './state.js';
import { shade, blit, ITEM, IPAL, PACK, PACK_PAL, NPC_LOOK } from './sprites.js';
import { blockCol, blockRow } from './rides.js';
import { SHELVES, STOCK, TOWELS, ICE_NEED } from './data/items.js';
import { RING_EVERY } from './config.js';

const hash = (x, y) => (x * 73 + y * 151 + x * y * 7) % 11;

// Podłogi pokoi (kolory jak na rysunku domu):
// znak: [podłoga, wzorek, ściana nad podłogą, rodzaj wzorku]
const FL = {
  '1': ['#dcc3f2', '#c7a3e8', '#a97ad6', 'plytki'], // łazienka – fioletowa
  '2': ['#ffd9ab', '#f4c088', '#f7a94f', 'plytki'], // kuchnia – pomarańczowa
  '3': ['#c4e6f8', '#a9d6f0', '#7fc0e6', 'dywan'],  // sypialnia – błękitna
  '4': ['#86d6c6', '#6cc3b1', '#2c9e8c', 'dywan'],  // do wychodzenia – morska
  '5': ['#ffc6da', '#f7aac4', '#f28bb0', 'dywan'],  // piwnica – różowa
  '6': ['#bcc0c8', '#a5a9b2', '#878c97', 'beton'],  // piwnica – szara
  '8': ['#eef1f4', '#d9dee5', '#6fa8dc', 'plytki'], // sklep – jasne płytki, niebieskie ściany
  '9': ['#f2b8a0', '#e39a80', '#c8664a', 'plytki'], // kuchnia babci – ceglaste płytki
  ';': ['#c2d0e0', '#a3b6cc', '#6f86a3', 'deski'],  // korytarz babci – niebieskie deski (jak na rysunku)
  ',': ['#f3d7a8', '#e2bd85', '#f28bb0', 'deski'],  // salon babci – jasne deski, różowe ściany
  // przedszkole nr 14: ściany w kolorach fasady (pomarańczowy i limonkowy)
  'ô': ['#eee6d6', '#ddd2bd', '#f2a43a', 'plytki'], // hol i szatnia – jasne płytki
  'ò': ['#e8d2a8', '#d6b987', '#9cc23c', 'deski'],  // pokój pani dyrektor – jasne deski
  'à': ['#ffd0dc', '#f7b3c6', '#e0607e', 'dywan'],  // sala Malinek – malinowy dywan
  'â': ['#f3f0c0', '#e3dc96', '#c8d63a', 'dywan'],  // sala Świetlików – żółtozielony dywan
  'á': ['#cfe9f7', '#b2daf0', '#7fc0e6', 'dywan'],  // sala maluszków babci Dorotki – błękitny dywan
  // u wujka Ernesta (według rysunku): zielone ściany w salonie i kuchni
  'ā': ['#ecd3a4', '#d9b984', '#7fb08a', 'deski'],  // salon z jadalnią – jasne deski
  'ă': ['#f3eadc', '#e2d6c2', '#7fb08a', 'plytki'], // kuchnia – kremowe płytki
  'ē': ['#e3d9c6', '#cbbfa6', '#b58a5a', 'plytki'], // hol – beżowe płytki
  'ė': ['#e6d3f7', '#d2b8ee', '#b48ae0', 'dywan'],  // pokój Wiktorii – liliowy dywan
  'ī': ['#cfe6f7', '#acd2ef', '#5aa0d8', 'plytki'], // łazienki – błękitne płytki
  'ō': ['#a9b0b8', '#959ca5', '#6f8aa3', 'beton'],  // siłownia – szara podłoga
  'ū': ['#f2e2c4', '#e3cda6', '#c99a6a', 'dywan'],  // sypialnia wujka i cioci – beżowy dywan
};
// Na jakiej podłodze stoją meble i ozdoby.
const ON = {
  o: '1', u: '1', I: '1', 'ą': '1', 'ś': '1',
  k: '2', c: '2', y: '2', t: '2', h: '2',
  b: '3', z: '3', l: '3', e: '3', J: '3', 'ł': '3',
  m: '4', n: '4', '7': '4',
  N: '5', Y: '5',
  U: '6',
  '0': '8', i: '8', '+': '8',
  '!': '4',
  s: ',', '<': ',', L: ',', P: ',', '/': ',', '?': '3', '>': '3',
  'ë': 'ô', 'ï': 'ô', 'œ': 'ô', 'õ': 'ò', 'ÿ': 'à', 'ú': 'à', 'ù': 'á',
  'Č': 'ā', 'Ţ': 'ā', 'š': 'ā', 'ť': 'ā', 'đ': 'ă', 'ď': 'ă', 'ĝ': 'ė', 'ğ': 'ė', 'ġ': 'ė', 'ħ': 'ē',
  'ŭ': 'ō', 'ů': 'ō', 'ň': 'ū',
};
// Meble stoją na podłodze pokoju obok (np. kuchenka u babci na płytkach babci);
// gdy obok nie ma podłogi, na podłodze z ON.
for (const k in { ...SHELVES, ...STOCK }) ON[k] = '8'; // regały, kosze i lodówka z tabliczkami stoją w sklepie
const floorOf = c => (FL[c] ? c : ON[c]);
// Kafelki, które wyglądają jak ściana (nad nimi rysujemy wierzch muru, a nie lico).
const WALLISH = 'WGMOD#a{ÜŸìíî' + Object.keys(TOWELS).join(''); // ręczniki, kurtka, rysunki i drzwi sal w ścianie
const BH = 'ĄĘÓŁ';  // kafelki domu babci Dorotki (z zewnątrz)
const RUG = 'rź';   // dywan u babci (z miejscem na domek z poduszek)
const XWALL = 'ÈÉËÕÂ'; // biała ściana domu wujka Ernesta (z zewnątrz)
const XROOF = 'ÃÕÂÈÉË'; // dach i ściany domu wujka: przy nich dach nie ma brzegu

// Napis ALDIK na szyldzie sklepu (piksele powiększone 2×, litery co 4 px).
const LOGO = [
  ['.##.', '#..#', '####', '#..#', '#..#'],
  ['#...', '#...', '#...', '#...', '####'],
  ['###.', '#..#', '#..#', '#..#', '###.'],
  ['###', '.#.', '.#.', '.#.', '###'],
  ['#..#', '#.#.', '##..', '#.#.', '#..#'],
];
const LOGO_W = LOGO.reduce((w, g) => w + g[0].length * 2 + 4, -4); // szerokość napisu w pikselach
const CARS = ['#e5484d', '#3b82f6', '#f2b632', '#1fb6a8', '#8a5cf0', '#f4f4f4'];
const GOODS = ['#e5484d', '#f2a541', '#ffd23f', '#3fae5a', '#4aa3f0', '#8a5cf0', '#ff7eb6', '#ffffff', '#b5793f'];

export function drawTile(cx, c, x, y, X, Y) {
  const R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(a, b, w, h); };
  const grass = () => {
    R('#5dbb63', X, Y, 16, 16);
    const h = hash(x, y);
    R('#4ea457', X + h, Y + ((h * 3) % 13), 2, 1);
    R('#78cf72', X + ((h * 5) % 14), Y + ((h * 7) % 14), 1, 2);
  };
  const floor = () => { R('#d39a62', X, Y, 16, 16); };
  const room = k => {
    const [a, b, , kind] = FL[k];
    R(a, X, Y, 16, 16);
    if (kind === 'plytki') {
      R(b, X, Y + 15, 16, 1); R(b, X + 15, Y, 1, 16);
      if ((x + y) % 2) { R(b, X + 3, Y + 3, 9, 9); R(a, X + 4, Y + 4, 7, 7); }
    } else if (kind === 'deski') {
      const h = hash(x, y);
      for (let i = 3; i < 16; i += 4) R(b, X, Y + i, 16, 1);
      R(b, X + (h % 7) + 2, Y, 1, 3); R(b, X + ((h * 3) % 9) + 5, Y + 4, 1, 3);
      R(b, X + ((h * 5) % 11) + 1, Y + 8, 1, 3); R(b, X + ((h * 7) % 8) + 6, Y + 12, 1, 3);
    } else {
      const h = hash(x, y);
      R(b, X + h + 2, Y + ((h * 3) % 12) + 2, kind === 'beton' ? 2 : 3, 1);
      R(b, X + ((h * 5) % 12) + 2, Y + ((h * 7) % 12) + 2, 1, kind === 'beton' ? 1 : 2);
    }
  };
  const under = () => {
    const found = [[0, 1], [-1, 0], [1, 0], [0, -1]].map(([dx, dy]) => tile(x + dx, y + dy)).filter(t => FL[t]);
    return found.includes(ON[c]) || !found.length ? ON[c] : found[0];
  };
  const on = () => room(under());
  // Lico ściany w kolorze pokoju, który jest pod nią.
  const wallFace = () => {
    let k = null;
    for (let i = 1; i <= 5 && !k; i++) if (FL[tile(x, y + i)]) k = tile(x, y + i);
    for (let i = 1; i <= 5 && !k; i++) k = floorOf(tile(x, y + i)) || null;
    const col = k ? FL[k][2] : '#f1dcc0';
    R(col, X, Y, 16, 16); R(shade(col, 0.86), X, Y + 12, 16, 4); R('#5b3a5e', X, Y, 16, 3);
  };
  // asfalt parkingu; lines = białe linie miejsca parkingowego po bokach
  const asphalt = lines => {
    const h = hash(x, y);
    R('#6e7480', X, Y, 16, 16);
    R('#7c828d', X + h + 2, Y + ((h * 3) % 13), 2, 1);
    R('#62676f', X + ((h * 5) % 14), Y + ((h * 7) % 14), 1, 1);
    if (lines) { R('#f4f4f4', X, Y + 1, 1, 15); R('#f4f4f4', X + 15, Y + 1, 1, 15); }
  };
  // chodnik z płytek; przy jezdni krawężnik
  const pave = () => {
    R('#cfd0d6', X, Y, 16, 16);
    R('#b4b6bf', X, Y + 7, 16, 1); R('#b4b6bf', X, Y + 15, 16, 1);
    const o = y % 2 ? 4 : 11;
    R('#b4b6bf', X + o, Y, 1, 7); R('#b4b6bf', X + (o + 8) % 16, Y + 8, 1, 7);
    if ('-:'.includes(tile(x, y + 1))) { R('#9a9ca6', X, Y + 13, 16, 3); R('#e4e5ea', X, Y + 13, 16, 1); }
    if ('-:'.includes(tile(x, y - 1))) R('#9a9ca6', X, Y, 16, 2);
  };
  const street = () => {
    const h = hash(x, y);
    R('#5d626c', X, Y, 16, 16);
    R('#6a707a', X + h + 2, Y + ((h * 3) % 13), 2, 1); R('#535860', X + ((h * 5) % 14), Y + ((h * 7) % 14), 1, 1);
  };
  // ściana domu babci: brzoskwiniowa z brokatem i pomarańczowym obrysem (jak na rysunku)
  const babciaWall = () => {
    const h = hash(x, y);
    R('#ffc98a', X, Y, 16, 16);
    R('#f7b26a', X + ((h * 3) % 12) + 2, Y + ((h * 5) % 10) + 3, 1, 3);
    R('#fff1d6', X + h + 2, Y + ((h * 3) % 12) + 2, 1, 1); R('#fff1d6', X + ((h * 5) % 13) + 1, Y + ((h * 7) % 13) + 1, 1, 1);
    if (!BH.includes(tile(x, y - 1))) R('#f28c28', X, Y, 16, 2);
    if (!BH.includes(tile(x - 1, y))) R('#f28c28', X, Y, 2, 16);
    if (!BH.includes(tile(x + 1, y))) R('#f28c28', X + 14, Y, 2, 16);
  };
  // ściana domku Uli: zielone ukośne kreski i brokat
  const uliWall = () => {
    R('#d6efc6', X, Y, 16, 16);
    for (const o of [0, 6, 11]) for (let k = 0; k < 16; k++) R('#6aa86a', X + (k + o + x * 3) % 16, Y + 15 - k, 1, 1);
    const h = hash(x, y);
    R('#ffffff', X + h + 2, Y + ((h * 3) % 12) + 2, 1, 1);
  };
  // dywan u babci: ciemny w żółte kreski, z żółtym brzegiem
  const rug = () => {
    R('#33283f', X, Y, 16, 16);
    for (let i = 0; i < 4; i++) R('#f2b632', X + ((i * 5 + y * 3 + x * 7) % 11) + 1, Y + i * 4 + 1, 4, 1);
    const edge = (dx, dy) => !RUG.includes(tile(x + dx, y + dy));
    if (edge(0, -1)) R('#f2b632', X, Y, 16, 2);
    if (edge(0, 1)) R('#f2b632', X, Y + 14, 16, 2);
    if (edge(-1, 0)) R('#f2b632', X, Y, 2, 16);
    if (edge(1, 0)) R('#f2b632', X + 14, Y, 2, 16);
  };
  // ŚNIEG u wujka Ernesta: biały, z błękitnymi cieniami i iskierkami
  const snow = () => {
    const h = hash(x, y);
    R('#eef4fb', X, Y, 16, 16);
    R('#dbe6f2', X + h + 1, Y + ((h * 3) % 12) + 2, 4, 1); R('#dbe6f2', X + ((h * 5) % 11) + 2, Y + ((h * 7) % 12) + 1, 3, 1);
    R('#ffffff', X + ((h * 7) % 14) + 1, Y + ((h * 2) % 13) + 1, 1, 1);
  };
  // biała ściana domu wujka (jak na zdjęciach): gładki tynk, na dole grafitowy cokół
  const xWall = () => {
    R('#f3f2ee', X, Y, 16, 16); R('#e4e3de', X + (hash(x, y) % 9) + 3, Y + 5, 2, 1);
    if (!XWALL.includes(tile(x, y + 1))) { R('#5a5e66', X, Y + 13, 16, 3); R('#6f747d', X, Y + 13, 16, 1); }
  };
  const zz = (col, a, b) => { R(col, a, b, 3, 1); R(col, a + 1, b + 1, 1, 1); R(col, a, b + 2, 3, 1); };
  const below = tile(x, y + 1);
  const sand = () => { R('#f3d98b', X, Y, 16, 16); R('#e2c470', X + (hash(x, y) % 10) + 2, Y + 6, 2, 2); };
  // deski mola: w poprzek, z ciemniejszymi szparami i słojami
  const deck = () => {
    const h = hash(x, y);
    R('#d6a466', X, Y, 16, 16);
    for (let i = 3; i < 16; i += 4) R('#b07e45', X, Y + i, 16, 1);
    R('#b07e45', X + (h % 8) + 2, Y, 1, 3); R('#b07e45', X + ((h * 3) % 8) + 6, Y + 4, 1, 3);
    R('#b07e45', X + ((h * 5) % 9) + 3, Y + 8, 1, 3); R('#b07e45', X + ((h * 7) % 7) + 5, Y + 12, 1, 3);
    R('#e8bf86', X + ((h * 3) % 10) + 2, Y + 1, 3, 1); R('#e8bf86', X + ((h * 5) % 10) + 3, Y + 9, 2, 1);
  };

  switch (c) {
    case '.':
      floor(); R('#c08752', X, Y + (y % 2 ? 5 : 11), 16, 1); R('#c08752', X + ((x * 5) % 16), Y, 1, 16);
      break;
    case '1': case '2': case '3': case '4': case '5': case '6': room(c); break;
    case '9': case ';': case ',': room(c); break; // podłogi u babci Dorotki
    case 'ô': case 'ò': case 'à': case 'â': case 'á': room(c); break; // podłogi w przedszkolu
    case '7': // różowy chodnik w korytarzu
      on(); R('#f28bb0', X, Y + 3, 16, 10); R('#ffb6cf', X, Y + 4, 16, 1); R('#d9709a', X, Y + 12, 16, 1);
      break;
    case 'W':
      if (WALLISH.includes(below)) { R('#5b3a5e', X, Y, 16, 16); R('#6c4870', X, Y, 16, 2); }
      else wallFace();
      break;
    case 'M': // okno w ścianie
      wallFace(); R('#fff', X + 1, Y + 3, 14, 10); R('#8fd3ff', X + 2, Y + 4, 12, 8); R('#c9ecff', X + 3, Y + 5, 3, 2);
      R('#fff', X + 7, Y + 4, 2, 8); R('#e9d7bf', X, Y + 12, 16, 2);
      break;
    case 'G': // wieszak; niebieski plecak wisi na nim, kiedy Helenka nie ma go na plecach
      wallFace(); R('#5a3a22', X + 5, Y + 4, 6, 1); R('#5a3a22', X + 7, Y + 3, 2, 3);
      if (!G.S.pack && !G.S.wear) blit(cx, PACK, X + 3, Y + 5, PACK_PAL);
      break;
    case 'O': { // okrągłe lustro – widać w nim bohaterkę
      wallFace();
      cx.fillStyle = '#1f8f86'; cx.beginPath(); cx.arc(X + 8, Y + 8, 6.5, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#d8f1f5'; cx.beginPath(); cx.arc(X + 8, Y + 8, 5, 0, Math.PI * 2); cx.fill();
      R(G.cfg.hair, X + 5, Y + 4, 6, 3); R(G.cfg.hair, X + 5, Y + 6, 1, 4); R(G.cfg.hair, X + 10, Y + 6, 1, 4);
      R(G.cfg.skin, X + 6, Y + 6, 4, 5);
      R(G.cfg.eyes, X + 6, Y + 7, 1, 1); R(G.cfg.eyes, X + 9, Y + 7, 1, 1); R('#c0506a', X + 7, Y + 9, 2, 1);
      break;
    }
    case 'D': // drzwi wyjściowe (brązowe, w ścianie)
      R('#5b3a5e', X, Y, 16, 16); R('#7a3e1a', X + 2, Y + 1, 12, 15);
      for (let i = 3; i < 16; i += 4) R('#9a5428', X + 2, Y + i, 12, 1);
      R('#2a1a2e', X + 4, Y + 7, 2, 3);
      break;
    case 'I': case 'J': // drzwi między pokojami: fioletowe (łazienka) i brązowo-pomarańczowe (sypialnia)
      R('#5b3a5e', X, Y, 16, 16);
      if (c === 'I') { R('#8a5cf0', X + 2, Y + 1, 12, 15); R('#a985f5', X + 2, Y + 1, 12, 2); }
      else { R('#8b4a1f', X + 2, Y + 1, 6, 15); R('#f2a541', X + 8, Y + 1, 6, 15); R('#a85d28', X + 3, Y + 4, 4, 1); R('#a85d28', X + 3, Y + 9, 4, 1); }
      R('#2a1a2e', X + 3, Y + 7, 2, 3); R('#2a1a2e', X + 11, Y + 7, 2, 3);
      break;
    case '^': case 'v': { // schody: ^ na górę, v w dół
      const cols = ['#7d828c', '#959aa4', '#adb2bb', '#c5c9d1'];
      if (c === 'v') cols.reverse();
      for (let i = 0; i < 4; i++) { R(cols[i], X, Y + i * 4, 16, 4); R('#5a5e66', X, Y + i * 4 + 3, 16, 1); }
      R('#2a1a2e', X, Y, 1, 16); R('#2a1a2e', X + 15, Y, 1, 16);
      const ay = c === '^' ? 0 : 1; // strzałka: w którą stronę prowadzą schody
      R('#fff', X + 7, Y + 3, 2, 10);
      R('#fff', X + 4, Y + (ay ? 9 : 6), 8, 1); R('#fff', X + 5, Y + (ay ? 10 : 5), 6, 1); R('#fff', X + 6, Y + (ay ? 11 : 4), 4, 1);
      break;
    }
    case 'o': // żółty sedes z niebieską wodą
      on(); R('#d9c75a', X + 3, Y, 10, 5); R('#f4e77f', X + 3, Y, 10, 4);
      R('#d9c75a', X + 2, Y + 5, 12, 10); R('#f4e77f', X + 3, Y + 5, 10, 9);
      R('#2f8fd6', X + 5, Y + 7, 6, 5); R('#9fd8ff', X + 6, Y + 8, 2, 1);
      break;
    case 'u': // umywalka z kranem, niebieskim mydłem i kubeczkiem ze szczoteczką
      on(); R('#d9c75a', X + 1, Y + 2, 14, 13); R('#f4e77f', X + 1, Y + 2, 14, 5);
      R('#cfe8f5', X + 4, Y + 3, 8, 3); R('#8a8f99', X + 7, Y, 2, 4); R('#3b5bd8', X + 12, Y + 3, 2, 2);
      R('#b8a648', X + 7, Y + 10, 2, 1);
      if (!G.S.brush) { R('#4aa3f0', X + 2, Y - 3, 1, 7); R('#e8f6ff', X + 3, Y - 3, 1, 2); } // szczoteczka (w ręce Helenki, kiedy myje zęby)
      R('#ff7eb6', X + 1, Y + 3, 3, 4); R('#ffb6cf', X + 1, Y + 3, 3, 1); // różowy kubeczek
      break;
    case 'ą': { // biała wanna 2×1 z niebieską wodą; kran przy lewym brzegu
      on();
      const l = tile(x - 1, y) !== 'ą';
      tub(cx, l ? X : X - 16, Y, X, 16);
      if (l) { R('#8a8f99', X + 1, Y + 6, 3, 3); R('#c7ccd6', X + 1, Y + 6, 3, 1); R('#3b82f6', X + 1, Y + 4, 2, 2); }
      break;
    }
    case 'ś': // prysznic: szary brodzik, zasłonka w kropki, słuchawka na ścianie
      on(); R('#c7ccd6', X + 1, Y, 15, 16); R('#e9eef3', X + 2, Y, 13, 14);
      R('#9aa1ad', X + 7, Y + 7, 3, 2); R('#6b7078', X + 8, Y + 7, 1, 2);    // odpływ
      R('#9aa1ad', X + 13, Y - 10, 2, 9); R('#9aa1ad', X + 9, Y - 10, 5, 2); // rura
      R('#c7ccd6', X + 6, Y - 9, 6, 3); R('#8a8f99', X + 7, Y - 7, 4, 1);   // słuchawka
      if (!G.S.bath || G.S.bath.kind !== 'shower') { // zasłonka zsunięta w lewo
        R('#8a5cf0', X, Y - 4, 4, 18); R('#a985f5', X + 1, Y - 4, 1, 18);
        R('#fff', X + 2, Y, 1, 1); R('#fff', X + 1, Y + 5, 1, 1); R('#fff', X + 2, Y + 10, 1, 1);
      }
      R('#8a8f99', X, Y - 5, 16, 1); // drążek zasłonki
      break;
    case 'k': on(); R('#c7ccd6', X, Y, 16, 11); R('#9aa1ad', X, Y + 11, 16, 3); R('#7a808a', X + 5, Y + 3, 6, 4); break;
    case 'c': { // kuchenka z patelnią
      on(); R('#3a3a44', X, Y, 16, 11); R('#24242c', X, Y + 11, 16, 3);
      const f = Math.floor(G.clock * 6) % 2;
      R('#55555f', X + 1, Y + 3, 6, 6); R(f ? '#ff7a3a' : '#ffb03a', X + 2, Y + 4, 4, 4);
      R('#111', X + 8, Y + 2, 6, 6); R('#111', X + 14, Y + 4, 2, 2); R('#e9e0a0', X + 10, Y + 4, 2, 2);
      break;
    }
    case 'y': // blat z różowym kwiatkiem w doniczce
      on(); R('#c7ccd6', X, Y, 16, 11); R('#9aa1ad', X, Y + 11, 16, 3);
      R('#f28bb0', X + 5, Y + 6, 6, 5); R('#ffb6cf', X + 5, Y + 6, 6, 1);
      R('#3fae5a', X + 7, Y + 2, 2, 4); R('#8a3a6a', X + 5, Y - 1, 6, 4); R('#c05a8a', X + 6, Y, 4, 2);
      break;
    case 't': { // stół z talerzem i garnkiem
      on();
      const l = tile(x - 1, y) !== 't', rr = tile(x + 1, y) !== 't';
      R('#b86b2e', X + (l ? 1 : 0), Y + 2, 16 - (l ? 1 : 0) - (rr ? 1 : 0), 12);
      R('#d98a45', X + (l ? 1 : 0), Y + 2, 16 - (l ? 1 : 0) - (rr ? 1 : 0), 3);
      if (l) { R('#fff', X + 4, Y + 6, 8, 6); R('#9ad24a', X + 7, Y + 8, 3, 2); }
      else { R('#222', X + 4, Y + 5, 8, 7); R('#555', X + 5, Y + 6, 3, 1); }
      break;
    }
    case 'h': { // krzesło (oparcie z dala od stołu)
      on();
      const left = 'tŢ'.includes(tile(x + 1, y));
      R('#7a4a2a', X + 4, Y + 5, 8, 8); R('#a46c40', X + 4, Y + 5, 8, 2);
      R('#5a3a22', left ? X + 3 : X + 11, Y + 1, 2, 13);
      break;
    }
    case 'b': case 'z': { // fioletowe łóżko; z = poduszka, na której śpi tata
      on();
      const bed = 'bz';
      const top = !bed.includes(tile(x, y - 1)), bot = !bed.includes(tile(x, y + 1));
      const l = !bed.includes(tile(x - 1, y)), r = !bed.includes(tile(x + 1, y));
      R('#6a2160', X, Y + (top ? 1 : 0), 16, 16 - (top ? 1 : 0));
      const dx = X + (l ? 1 : 0), dw = 16 - (l ? 1 : 0) - (r ? 1 : 0);
      if (top) { R('#fff', X + 2, Y + 2, 12, 7); R('#b0359a', dx, Y + 10, dw, 6); R('#c94fb3', dx, Y + 10, dw, 2); }
      else R('#b0359a', dx, Y, dw, bot ? 14 : 16);
      if (c === 'z' && !G.S.dad) { // kiedy tata wyszedł do korytarza, poduszka jest pusta
        const { h, s } = NPC_LOOK.tata.pal; // długie włosy rozsypane na poduszce, broda; okulary zdjął do spania
        R(h, X + 4, Y + 2, 8, 4); R(h, X + 3, Y + 4, 1, 6); R(h, X + 12, Y + 4, 1, 6);
        R(s, X + 5, Y + 4, 6, 5); R(h, X + 5, Y + 7, 6, 2); R(s, X + 7, Y + 7, 2, 1);
        R('#2a1a2e', X + 6, Y + 6, 1, 1); R('#2a1a2e', X + 9, Y + 6, 1, 1);
        const k = Math.floor(G.clock * 1.5) % 3; // chrapanie: Z z z
        zz('#3b2a6e', X + 11, Y - 2);
        if (k > 0) zz('#3b2a6e', X + 13, Y - 6);
        if (k > 1) zz('#3b2a6e', X + 11, Y - 10);
      }
      if (tile(x, y - 1) === 'z') { // pod kołdrą: tata przytula fioletowego misia
        R('#9c2a87', X + 3, Y, 10, 12);
        R('#6b4fc8', X + 9, Y + 1, 5, 5); R('#6b4fc8', X + 8, Y + 2, 7, 3); R('#2a1a2e', X + 10, Y + 2, 1, 1);
      }
      break;
    }
    case 'ł': { // łóżeczko Helenki 1×2: różowa rama, biała poduszka, kołdra w żółte gwiazdki
      on();
      const top = tile(x, y - 1) !== 'ł', sl = G.S.sleep; // sl – Helenka śpi w łóżeczku
      R('#a83e68', X + 1, Y + (top ? 1 : 0), 14, top ? 15 : 16);
      if (top) { R('#e06d9e', X + 1, Y + 1, 14, 2); R('#ffffff', X + 3, Y + 4, 10, 6); R('#e3e8f0', X + 3, Y + 9, 10, 1); }
      const by = top ? (sl ? 8 : 11) : 0; // kołderka: śpiącą Helenkę przykrywa pod brodę
      R('#ff9fc8', X + 2, Y + by, 12, (top ? 16 : 13) - by); R('#ffb6cf', X + 2, Y + by, 12, 1);
      for (const [a, b] of top ? [[4, 13], [10, 14]] : [[5, 3], [10, 6], [4, 9], [9, 11]])
        if (b > by) { R('#ffd23f', X + a, Y + b, 1, 1); R('#ffd23f', X + a - 1, Y + b + 1, 3, 1); }
      if (!top) R('#c0507e', X + 1, Y + 13, 14, 3);
      if (sl && top) { // głowa na poduszce, oczka zamknięte, nad nią Z z z
        R(G.cfg.hair, X + 4, Y + 2, 8, 4); R(G.cfg.hair, X + 3, Y + 4, 1, 4); R(G.cfg.hair, X + 12, Y + 4, 1, 4);
        R(G.cfg.skin, X + 5, Y + 4, 6, 4); R('#2a1a2e', X + 5, Y + 6, 2, 1); R('#2a1a2e', X + 9, Y + 6, 2, 1);
        const k = Math.floor(G.clock * 1.5) % 3;
        zz('#3b2a6e', X + 12, Y - 2);
        if (k > 0) zz('#3b2a6e', X + 14, Y - 6);
        if (k > 1) zz('#3b2a6e', X + 12, Y - 10);
      }
      break;
    }
    case 'l': // czerwona szafka nocna z lampką
      on(); R('#a8282c', X + 2, Y + 5, 12, 10); R('#e5484d', X + 2, Y + 5, 12, 4); R('#7a1a1e', X + 7, Y + 11, 2, 1);
      R('#5a3a22', X + 7, Y + 2, 2, 4); R('#f2a541', X + 5, Y - 1, 6, 4); R('#ffd27a', X + 6, Y - 1, 4, 1);
      break;
    case 'e': // fioletowe kapcie
      on(); R('#6b3fc8', X + 3, Y + 4, 4, 8); R('#6b3fc8', X + 9, Y + 5, 4, 8);
      R('#a98af5', X + 4, Y + 5, 2, 3); R('#a98af5', X + 10, Y + 6, 2, 3);
      break;
    case 'm': // wycieraczka
      on(); R('#2a2a2a', X + 1, Y + 2, 14, 12);
      for (let i = 4; i < 13; i += 3) R('#5a5a5a', X + 2, Y + i, 12, 1);
      break;
    case 'n': // różowe buty
      on(); R('#e06d9e', X + 2, Y + 3, 5, 9); R('#e06d9e', X + 9, Y + 4, 5, 9);
      R('#ffb6cf', X + 3, Y + 4, 3, 2); R('#ffb6cf', X + 10, Y + 5, 3, 2);
      R('#7a2a4a', X + 3, Y + 7, 3, 1); R('#7a2a4a', X + 10, Y + 8, 3, 1);
      break;
    case 'N': // mikrofon na stojaku
      on(); R('#0003', X + 4, Y + 13, 8, 2); R('#333', X + 5, Y + 12, 6, 2); R('#666', X + 7, Y + 4, 2, 9);
      R('#2a2a2a', X + 6, Y, 4, 5); R('#888', X + 7, Y + 1, 2, 1);
      break;
    case 'Y': // pomarańczowy stolik; na lewej części zielony zamek z klocków
      on(); R('#c06e1e', X, Y + 5, 16, 9); R('#f2a541', X, Y + 5, 16, 3);
      if (tile(x - 1, y) !== 'Y') {
        R('#1f8f86', X + 4, Y - 1, 9, 8); R('#1f8f86', X + 4, Y - 3, 2, 2); R('#1f8f86', X + 11, Y - 3, 2, 2);
        R('#2bb3a7', X + 4, Y - 1, 9, 2); R('#0f5a54', X + 7, Y + 3, 3, 4);
      }
      break;
    case 'U': // pudło z różowym misiem
      on(); R('#8b5a34', X + 2, Y, 1, 7); R('#8b5a34', X + 13, Y, 1, 7);
      R('#ff9fc8', X + 4, Y, 2, 2); R('#ff9fc8', X + 10, Y, 2, 2); R('#ff9fc8', X + 5, Y + 1, 6, 5); R('#ff9fc8', X + 3, Y + 6, 10, 2);
      R('#2a1a2e', X + 6, Y + 3, 1, 1); R('#2a1a2e', X + 9, Y + 3, 1, 1); R('#c0506a', X + 7, Y + 4, 2, 1);
      R('#c9a06a', X + 1, Y + 7, 14, 8); R('#e0bd86', X + 1, Y + 7, 14, 2);
      break;
    case 'g': grass(); break;
    case 'F': grass(); R('#fff6', X + 4, Y + 5, 2, 2); R('#ffd23f', X + 10, Y + 9, 2, 2); R('#ff7eb6', X + 6, Y + 11, 2, 2); break;
    case 'T': grass(); R('#7a4a2a', X + 6, Y + 10, 4, 6); R('#2f7d43', X + 1, Y + 1, 14, 11); R('#3f9a53', X + 3, Y + 2, 8, 5); R('#256836', X + 1, Y + 9, 14, 3); break;
    case 'H':
      if (below === 'H' || below === 'd') { R('#c8423e', X, Y, 16, 16); R('#a8322f', X, Y + (y % 2 ? 4 : 10), 16, 2); }
      else { R('#f6e7cf', X, Y, 16, 16); R('#8fd3ff', X + 4, Y + 4, 8, 7); R('#5a3a2a', X + 4, Y + 4, 8, 1); }
      break;
    case 'd': R('#f6e7cf', X, Y, 16, 16); R('#7a4a2a', X + 3, Y + 2, 10, 14); R('#ffd23f', X + 10, Y + 9, 2, 2); break;
    case 'p': R('#e8cf9c', X, Y, 16, 16); R('#d7bb85', X + (hash(x, y) % 12), Y + 5, 3, 2); break;
    case 'f': grass(); R('#fff1d6', X, Y + 5, 16, 2); R('#fff1d6', X, Y + 10, 16, 2); R('#fff1d6', X + 2, Y + 2, 3, 13); R('#fff1d6', X + 11, Y + 2, 3, 13); break;
    case 'w': {
      R('#3fa4e8', X, Y, 16, 16);
      const k = (Math.floor(G.clock * 2) + x + y) % 4;
      R('#9fd8ff', X + 2 + k * 2, Y + 4 + (k % 2) * 6, 4, 1);
      break;
    }
    case 'S': // piasek; tuż przy wodzie mokry i ciemniejszy
      sand();
      if (below === 'ŵ') { R('#e2c06e', X, Y + 12, 16, 4); R('#d4b060', X, Y + 15, 16, 1); }
      break;
    case 'B': grass(); R('#8b5a34', X + 1, Y + 5, 14, 3); R('#8b5a34', X + 1, Y + 9, 14, 3); R('#5a3a22', X + 2, Y + 12, 2, 4); R('#5a3a22', X + 12, Y + 12, 2, 4); break;
    case 'C':
      grass(); R('#7a4a2a', X + 1, Y + 6, 14, 9); R('#a46c40', X + 1, Y + 6, 14, 2); R('#ffd23f', X + 1, Y + 10, 14, 1);
      if (G.S.open) { R('#3a2412', X + 2, Y + 3, 12, 4); R('#a46c40', X + 1, Y + 1, 14, 3); }
      else { R('#8b5a34', X + 1, Y + 3, 14, 4); R('#ffd23f', X + 7, Y + 7, 2, 3); }
      break;
    case 'E': // przejście na sąsiednią mapę: ścieżka ze strzałką (w bok, a na górnym i dolnym brzegu mapy – w górę i w dół)
      R('#e8cf9c', X, Y, 16, 16);
      if (y === 0 || below === '#') { R('#c9a86a', X + 7, Y + 5, 2, 6); R('#c9a86a', X + 5, y === 0 ? Y + 5 : Y + 9, 6, 2); break; }
      R('#c9a86a', X + 5, Y + 7, 6, 2);
      if (x === 0) { R('#c9a86a', X + 5, Y + 5, 2, 6); } else { R('#c9a86a', X + 9, Y + 5, 2, 6); }
      break;
    case 'Z': { // zjeżdżalnia 2×3: lewa kolumna to drabinka, prawa to ślizg
      grass();
      const c0 = blockCol('Z', x, y), r0 = blockRow('Z', x, y);
      if (r0 === 0) { // podest na górze, z czerwoną poręczą
        R('#8b5a34', X, Y + 9, 16, 7); R('#b5793f', X, Y + 4, 16, 5); R('#d9995a', X, Y + 4, 16, 2);
        R('#e5484d', c0 ? X + 13 : X + 1, Y - 6, 2, 11);
        if (c0 === 0) { R('#e5484d', X + 1, Y - 6, 11, 2); }
        else { R('#3b82f6', X + 1, Y + 2, 13, 3); R('#9fd8ff', X + 4, Y + 2, 3, 3); }
      } else if (c0 === 0) { // drabinka
        R('#e5484d', X + 2, Y, 2, 16); R('#e5484d', X + 11, Y, 2, 16);
        for (let i = 1; i < 16; i += 4) R('#ffd23f', X + 4, Y + i, 7, 2);
      } else { // ślizg
        R('#2a5fae', X, Y, 16, 16); R('#3b82f6', X + 2, Y, 13, 16); R('#9fd8ff', X + 4, Y, 3, 16);
        if (tile(x, y + 1) !== 'Z') { R('#2a5fae', X, Y + 10, 16, 6); R('#3b82f6', X, Y + 11, 16, 4); }
      }
      break;
    }
    case 'X': { // huśtawki 3×2: belka i słupki (siedziska rysuje js/rides.js)
      grass();
      const c0 = blockCol('X', x, y), r0 = blockRow('X', x, y);
      if (c0 === 0) R('#6b4226', X, r0 ? Y : Y + 4, 3, r0 ? 14 : 12);
      if (c0 === 2) R('#6b4226', X + 13, r0 ? Y : Y + 4, 3, r0 ? 14 : 12);
      if (r0 === 0) { R('#8b5a34', X, Y + 3, 16, 4); R('#a46c40', X, Y + 3, 16, 1); }
      break;
    }
    case 'K': { // karuzela 2×2: piaskowe kółko pod spodem (tarcza w js/rides.js)
      grass();
      const ox = X - blockCol('K', x, y) * 16, oy = Y - blockRow('K', x, y) * 16;
      cx.save(); cx.beginPath(); cx.rect(X, Y, 16, 16); cx.clip();
      cx.fillStyle = '#c9a86a'; cx.beginPath(); cx.arc(ox + 16, oy + 18, 15, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#e8cf9c'; cx.beginPath(); cx.arc(ox + 16, oy + 18, 13, 0, Math.PI * 2); cx.fill();
      cx.restore();
      break;
    }
    case 'R': // bujak na sprężynie (konika rysuje js/rides.js)
      grass(); R('#0002', X + 3, Y + 14, 10, 2);
      R('#6b6f78', X + 5, Y + 13, 6, 3); R('#9aa1ad', X + 7, Y + 8, 2, 6);
      for (let i = 8; i < 14; i += 2) R('#c7ccd6', X + 6, Y + i, 4, 1);
      break;
    case 'V': // ważka: czop w środku bloku (deskę rysuje js/rides.js)
      grass();
      if (blockCol('V', x, y) === 1) {
        R('#0002', X - 5, Y + 14, 10, 2);
        R('#6b6f78', X - 4, Y + 11, 8, 4); R('#9aa1ad', X - 1, Y + 6, 2, 6);
      }
      break;
    // ---------- Aldik: parking i budynek ----------
    case 'A': // płaski szary dach
      R('#9aa1ad', X, Y, 16, 16); R('#8a909b', X, Y + (y % 2 ? 3 : 11), 16, 1);
      if (below !== 'A') R('#6b7078', X, Y + 13, 16, 3);
      break;
    case '|': // ściana sklepu; na dole witryna i niebieski pas
      R('#e9edf2', X, Y, 16, 16);
      if (below === '|' || below === 'Q') R('#d5dae2', X, Y + 14, 16, 2);
      else {
        R('#5a606b', X + 1, Y + 1, 14, 11); R('#8fd3ff', X + 2, Y + 2, 12, 9); R('#c9ecff', X + 3, Y + 3, 3, 4);
        R('#1f4fa8', X, Y + 12, 16, 4); R('#f2a541', X, Y + 12, 16, 1);
      }
      break;
    case 'Q': { // niebieski szyld z napisem ALDIK: tyle kafelków, ile liter Q stoi obok siebie na mapie
      let k = 0, n = 1;                              // k – ile Q na lewo od tego kafelka, n – ile Q razem
      while (tile(x - k - 1, y) === 'Q') k++;
      while (tile(x - k + n, y) === 'Q') n++;
      const ox = X - k * 16, w = n * 16;
      cx.save(); cx.beginPath(); cx.rect(X, Y, 16, 16); cx.clip();
      R('#e9edf2', X, Y, 16, 16);
      R('#ffffff', ox + 1, Y + 1, w - 2, 14); R('#1f3f9a', ox + 2, Y + 2, w - 4, 12);
      let lx = ox + Math.floor((w - LOGO_W) / 2); // napis na środku szyldu
      for (const g of LOGO) {
        for (let r = 0; r < g.length; r++)
          for (let i = 0; i < g[r].length; i++) if (g[r][i] === '#') R('#ffffff', lx + i * 2, Y + 3 + r * 2, 2, 2);
        lx += g[0].length * 2 + 4;
      }
      cx.restore();
      break;
    }
    case 'a': // szklane drzwi sklepu (te same z obu stron)
      R('#3a3f4a', X, Y, 16, 16);
      R('#8fd3ff', X + 2, Y + 2, 5, 14); R('#8fd3ff', X + 9, Y + 2, 5, 14);
      R('#c9ecff', X + 3, Y + 3, 1, 6); R('#c9ecff', X + 10, Y + 3, 1, 6);
      R('#5a606b', X + 6, Y + 8, 1, 3); R('#5a606b', X + 9, Y + 8, 1, 3);
      break;
    case 'x': asphalt(false); break;
    case '=': asphalt(true); break;
    case 'j': { // samochód z góry
      asphalt(true);
      const col = CARS[hash(x, y) % CARS.length];
      R('#0003', X + 3, Y + 2, 11, 14);
      R('#1a1a1a', X + 2, Y + 3, 1, 3); R('#1a1a1a', X + 13, Y + 3, 1, 3);
      R('#1a1a1a', X + 2, Y + 11, 1, 3); R('#1a1a1a', X + 13, Y + 11, 1, 3);
      R(col, X + 3, Y + 1, 10, 14); R(shade(col, 0.85), X + 4, Y + 7, 8, 4);
      R('#2a3a4a', X + 4, Y + 4, 8, 3); R('#2a3a4a', X + 4, Y + 11, 8, 2);
      R('#fff6b0', X + 4, Y + 1, 2, 1); R('#fff6b0', X + 10, Y + 1, 2, 1);
      break;
    }
    case 'q': // srebrne wózki sklepowe wsunięte jeden w drugi
      asphalt(false);
      for (let i = 0; i < 2; i++) {
        const a = X + 1 + i * 3;
        R('#8a909b', a, Y + 4, 11, 7); R('#c7ccd6', a + 1, Y + 5, 9, 5);
        R('#8a909b', a + 4, Y + 5, 1, 5); R('#8a909b', a + 1, Y + 7, 9, 1);
      }
      R('#e5484d', X + 13, Y + 2, 2, 3); R('#8a909b', X + 3, Y + 11, 1, 2); R('#8a909b', X + 12, Y + 11, 1, 2);
      R('#2a2a2a', X + 2, Y + 13, 3, 2); R('#2a2a2a', X + 11, Y + 13, 3, 2);
      break;

    // ---------- Aldik: w środku sklepu ----------
    case '8': room(c); break;
    case '0': // lodówka z jogurtami i serkami
      on(); fridge(R, X, Y);
      R('#ffffff', X + 2, Y + 2, 3, 4); R('#ff7eb6', X + 2, Y + 2, 3, 1);
      R('#ffffff', X + 6, Y + 2, 3, 4); R('#8a5cf0', X + 6, Y + 2, 3, 1);
      R('#ff7eb6', X + 10, Y + 3, 2, 3); R('#ffd23f', X + 12, Y + 3, 2, 3);
      R('#ffd23f', X + 3, Y + 8, 2, 3); R('#8a5cf0', X + 6, Y + 8, 2, 3); R('#ff7eb6', X + 9, Y + 8, 2, 3); R('#3fae5a', X + 12, Y + 8, 2, 3);
      break;
    case 'i': // regał z kolorowymi paczkami
      on(); R('#d5dae2', X, Y, 16, 15);
      for (let j = 0; j < 3; j++) {
        for (let k = 0; k < 3; k++)
          R(GOODS[(x * 3 + y * 5 + j * 7 + k) % GOODS.length], X + 1 + k * 5, Y + j * 5, 4, 4);
        R('#8a909b', X, Y + 4 + j * 5, 16, 1);
      }
      if (tile(x, y + 1) !== 'i') R('#6b7078', X, Y + 14, 16, 2);
      break;
    case '+': // kasa: taśma z zakupami, a przy pani kasjerce czytnik
      on(); R('#c7ccd6', X, Y + 10, 16, 5); R('#9aa1ad', X, Y + 14, 16, 1);
      R('#2a2a2a', X, Y + 3, 16, 8); R('#444', X, Y + 6, 16, 1);
      if (tile(x + 1, y) === '+') { R('#ffd23f', X + 3, Y + 3, 4, 3); R('#ffffff', X + 9, Y + 2, 3, 4); }
      else { R('#5a606b', X + 8, Y, 7, 7); R('#8fd3ff', X + 9, Y + 1, 5, 3); R('#e5484d', X + 9, Y + 5, 2, 1); }
      break;

    // ---------- ulica ----------
    case 'ę': pave(); break;
    case 'ó': // tu parkuje Opelek (auto rysuje js/render.js): na chodniku albo na parkingu z liniami
      if (!'x='.includes(below)) { pave(); break; }
      asphalt(false);
      if (tile(x - 1, y) !== 'ó') R('#f4f4f4', X, Y + 1, 1, 15);
      if (tile(x + 1, y) !== 'ó') R('#f4f4f4', X + 15, Y + 1, 1, 15);
      break;
    case '-': // jezdnia; między pasami ruchu przerywana linia
      street();
      if (tile(x, y + 1) === '-') R('#f4f4f4', X + 4, Y + 15, 8, 1);
      if (tile(x, y - 1) === '-') R('#f4f4f4', X + 4, Y, 8, 1);
      break;
    case ':': { // pasy: poziome białe paski w poprzek przejścia, ciągłe przez sąsiednie kafelki pasów
      street();
      const l = tile(x - 1, y) === ':' ? 0 : 2, r = tile(x + 1, y) === ':' ? 0 : 2;
      for (let i = 2; i < 16; i += 8) R('#f4f4f4', X + l, Y + i, 16 - l - r, 4);
      break;
    }
    case '!': { // stolik z czerwonym telefonem; kiedy dzwoni, telefon się trzęsie, a słuchawka podskakuje
      on();
      R('#8b5a34', X + 1, Y + 8, 14, 3); R('#a46c40', X + 1, Y + 8, 14, 1);
      R('#5a3a22', X + 2, Y + 11, 2, 5); R('#5a3a22', X + 12, Y + 11, 2, 5);
      const ringing = G.S.q.babcia === 0 && G.clock % RING_EVERY < 1.1;
      const j = ringing ? (Math.floor(G.clock * 24) % 2 ? 1 : -1) : 0, up = ringing ? 1 : 0;
      R('#e5484d', X + 4 + j, Y + 3, 8, 5); R('#b8323a', X + 4 + j, Y + 7, 8, 1); R('#fff', X + 7 + j, Y + 4, 2, 2);
      R('#b8323a', X + 3 - j, Y + 1 - up, 10, 2); R('#b8323a', X + 3 - j, Y + 2 - up, 2, 2); R('#b8323a', X + 11 - j, Y + 2 - up, 2, 2);
      if (ringing) { // drrryń: kreseczki po bokach
        R('#ffd23f', X, Y + 1, 1, 3); R('#ffd23f', X + 1, Y - 2, 1, 2);
        R('#ffd23f', X + 15, Y + 1, 1, 3); R('#ffd23f', X + 14, Y - 2, 1, 2);
      }
      break;
    }

    // ---------- dom babci Dorotki z zewnątrz ----------
    case 'Ą': babciaWall(); break;
    case 'Ę': // niebieskie okno na piętrze
      babciaWall();
      R('#2f4fd8', X + 2, Y + 4, 12, 9); R('#2f4fd8', X + 3, Y + 3, 10, 11);
      R('#4a7af0', X + 3, Y + 5, 4, 3); R('#9fd8ff', X + 4, Y + 5, 1, 1);
      R('#1a2a7a', X + 7, Y + 3, 2, 11); R('#1a2a7a', X + 2, Y + 8, 12, 1);
      break;
    case 'Ó': // białe okno z łukiem na parterze
      babciaWall();
      R('#4a3a8a', X + 3, Y + 5, 10, 10); R('#4a3a8a', X + 4, Y + 3, 8, 2); R('#4a3a8a', X + 6, Y + 2, 4, 1);
      R('#fff6ec', X + 4, Y + 5, 8, 9); R('#fff6ec', X + 5, Y + 4, 6, 1); R('#fff6ec', X + 7, Y + 3, 2, 1);
      R('#4a3a8a', X + 7, Y + 3, 2, 11); R('#4a3a8a', X + 4, Y + 9, 8, 1);
      break;
    case 'Ł': // niebieskie drzwi z zieloną klamką
      babciaWall();
      R('#1f4fa8', X + 3, Y + 2, 10, 14); R('#3b82f6', X + 4, Y + 3, 8, 13);
      R('#5f9cf8', X + 5, Y + 3, 1, 13); R('#5f9cf8', X + 9, Y + 3, 1, 13);
      R('#3fae5a', X + 10, Y + 8, 2, 3);
      break;
    case 'Ś': // komin z pomarańczowym daszkiem
      grass();
      R('#f28c28', X + 3, Y, 10, 16); R('#ffc98a', X + 4, Y, 8, 16);
      if (tile(x, y - 1) !== 'Ś') {
        R('#c0441f', X + 2, Y, 12, 5); R('#e5603a', X + 3, Y + 1, 10, 3);
        for (let i = 4; i < 13; i += 2) R('#c0441f', X + i, Y + 1, 1, 3);
      }
      break;
    case '"': // niebieskie kwiatki babci
      grass();
      for (let i = 0; i < 4; i++) {
        const a = X + 1 + i * 4, b = Y + 2 + (i % 2) * 3;
        R('#3b5bd8', a, b, 2, 13 - (i % 2) * 3); R('#9fb8ff', a, b, 2, 2); R('#3fae5a', a + 1, Y + 12, 2, 4);
      }
      break;
    // domek Uli
    case 'Ż': uliWall(); break;
    case 'Ź': uliWall(); R('#3f7d3f', X + 3, Y + 3, 10, 10); R('#c8e05a', X + 4, Y + 4, 8, 8); R('#3f7d3f', X + 7, Y + 4, 2, 8); R('#3f7d3f', X + 4, Y + 7, 8, 1); break;
    case 'Ń': uliWall(); R('#3f7d3f', X + 3, Y + 2, 10, 14); R('#9ab83a', X + 4, Y + 3, 8, 13); R('#2f5f2f', X + 10, Y + 9, 2, 2); break;
    case 'Ć': // różowy dach domku Uli
      grass();
      R('#f7a6d6', X, Y + 4, 16, 12); R('#ffc4e6', X, Y + 4, 16, 2); R('#e57fbf', X, Y + 13, 16, 3);
      R('#ffffff', X + hash(x, y) + 2, Y + 8, 1, 1);
      break;

    // ---------- dom babci Dorotki w środku ----------
    case 'r': case 'ź': rug(); break; // na ź stoi domek z poduszek (rysuje go js/render.js)
    case 's': { // fioletowa kanapa, stoi przodem do telewizora (widać oparcie)
      on();
      const l = tile(x - 1, y) !== 's', r = tile(x + 1, y) !== 's';
      R('#7a3fc0', X, Y + 3, 16, 11); R('#9b5de5', X, Y + 3, 16, 7);
      R('#5a2a9a', X, Y + 10, 16, 5); R('#6b3fc8', X, Y + 10, 16, 1);
      if (l) R('#5a2a9a', X, Y + 2, 3, 13);
      if (r) R('#5a2a9a', X + 13, Y + 2, 3, 13);
      if (!l) R('#7a3fc0', X, Y + 4, 1, 6);
      break;
    }
    case '<': { // telewizor na fioletowej szafce: leci bajka o rudym kotku
      on();
      R('#7a3fc0', X + 1, Y + 9, 14, 6); R('#9b5de5', X + 1, Y + 9, 14, 2); R('#5a2a9a', X + 7, Y + 11, 2, 2);
      R('#2a2a34', X + 1, Y - 3, 14, 12);
      const k = Math.floor(G.clock * 2) % 3, d = k === 1 ? 1 : 0;
      R(['#8fd3ff', '#ffd27a', '#b5f0a0'][k], X + 2, Y - 2, 12, 9);
      R('#f0923a', X + 5 + d, Y + 1, 6, 4); R('#f0923a', X + 5 + d, Y, 1, 1); R('#f0923a', X + 10 + d, Y, 1, 1);
      R('#2a1a2e', X + 6 + d, Y + 2, 1, 1); R('#2a1a2e', X + 9 + d, Y + 2, 1, 1);
      break;
    }
    case '?': // szafa z ubraniami (drzwi otwarte)
      on();
      R('#7a4a2a', X + 1, Y - 5, 14, 20); R('#a46c40', X + 1, Y - 5, 14, 2);
      R('#3a2420', X + 3, Y - 2, 10, 14); R('#c7ccd6', X + 3, Y - 2, 10, 1);
      R('#2a2a34', X + 3, Y - 1, 3, 9); R('#e5484d', X + 6, Y - 1, 3, 10); R('#3b82f6', X + 9, Y - 1, 3, 8);
      R('#5a3a22', X + 1, Y + 13, 14, 2);
      break;
    case '>': { // zielone łóżko 1×2: żółta rama, zielona kołdra w żółte kwiatki
      on();
      const top = tile(x, y - 1) !== '>';
      R('#d9a520', X + 1, Y + (top ? 1 : 0), 14, top ? 15 : 14);
      if (top) { R('#f2b632', X + 1, Y + 1, 14, 2); R('#ffffff', X + 3, Y + 4, 10, 6); }
      const by = top ? 11 : 0;
      R('#5aa84a', X + 2, Y + by, 12, (top ? 16 : 12) - by); R('#7ac06a', X + 2, Y + by, 12, 1);
      for (const [a, b] of top ? [[5, 13]] : [[4, 3], [10, 6], [6, 9]]) R('#ffd23f', X + a, Y + b, 2, 2);
      if (!top) R('#b8861a', X + 1, Y + 13, 14, 3);
      break;
    }
    case '{': // kurtka na wieszaku w ścianie
      wallFace();
      R('#5a3a22', X + 6, Y + 2, 4, 1); R('#5a3a22', X + 7, Y + 1, 2, 3);
      R('#2a2a34', X + 4, Y + 4, 8, 10); R('#2a2a34', X + 2, Y + 5, 2, 8); R('#2a2a34', X + 12, Y + 5, 2, 8);
      R('#3a3a48', X + 5, Y + 3, 6, 2); R('#8a8f99', X + 8, Y + 5, 1, 9);
      break;
    case 'L': // czerwona skrzynia z zabawkami
      on(); R('#e5484d', X + 1, Y + 5, 14, 10); R('#ffd23f', X + 1, Y + 5, 14, 2); R('#3b82f6', X + 5, Y + 9, 6, 3);
      R('#3fae5a', X + 3, Y + 1, 4, 4); R('#ff9fc8', X + 9, Y + 2, 4, 3);
      break;
    case '/': { // duży domek dla lalek 3×3: każdy kafelek rysuje swój kawałek obrazka
      on();
      cx.save(); cx.beginPath(); cx.rect(X, Y, 16, 16); cx.clip();
      dollhouse(cx, X - blockCol('/', x, y) * 16, Y - blockRow('/', x, y) * 16);
      cx.restore();
      break;
    }
    case 'P': // zielony kwiatek w doniczce
      on(); R('#b5653a', X + 4, Y + 10, 8, 6); R('#3fae5a', X + 2, Y + 1, 12, 10); R('#5fd07a', X + 4, Y + 2, 4, 4);
      break;

    // ---------- przedszkole nr 14 z zewnątrz (według zdjęć) ----------
    case 'ü': { // płaski jasnoszary dach z attyką; na dole biały gzyms i czarna rynna
      R('#c9ccd2', X, Y, 16, 16);
      const h = hash(x, y);
      R('#b5b9c0', X + h + 2, Y + ((h * 3) % 10) + 3, 2, 1); R('#dadde2', X + ((h * 5) % 13) + 1, Y + ((h * 7) % 10) + 3, 1, 1);
      if (tile(x, y - 1) !== 'ü') R('#eef0f2', X, Y, 16, 3);
      if (tile(x - 1, y) !== 'ü') R('#eef0f2', X, Y, 3, 16);
      if (tile(x + 1, y) !== 'ü') R('#eef0f2', X + 13, Y, 3, 16);
      if (below !== 'ü') { R('#f4f4f0', X, Y + 12, 16, 3); R('#2f3338', X, Y + 15, 16, 1); }
      if (x % 7 === 2 && tile(x, y - 1) !== 'ü') { R('#9aa0a8', X + 4, Y + 5, 7, 5); R('#b9bdc4', X + 4, Y + 5, 7, 2); } // wywietrznik
      break;
    }
    case 'ö': // piętro: pomarańczowy pas, limonkowa ściana, co trzeci kafelek pomarańczowy filar
      schoolWall(cx, R, x, X, Y, 1);
      if ('éêÊ'.includes(below)) { // daszek nad wejściem: biała płyta z czarną obróbką
        R('#2f3338', X, Y + 10, 16, 1); R('#f4f4f0', X, Y + 11, 16, 4); R('#c9c9c4', X, Y + 15, 16, 1);
      }
      break;
    case 'ä': schoolWall(cx, R, x, X, Y, 0); break; // parter z oknem i cokołem z szarego kamienia
    case 'é': // drzwi wejściowe: ciemnobrązowe, przeszklone, pod daszkiem
      R('#e9e9e4', X, Y, 16, 16); R('#cfcfca', X, Y, 16, 3);
      R('#3a2418', X + 3, Y + 2, 10, 14); R('#7f9cb0', X + 4, Y + 3, 3, 8); R('#7f9cb0', X + 9, Y + 3, 3, 8);
      R('#a9c1d1', X + 4, Y + 3, 1, 3); R('#a9c1d1', X + 9, Y + 3, 1, 3); R('#c7ccd6', X + 8, Y + 10, 1, 2);
      R('#9aa0a8', X + 2, Y + 15, 12, 1);
      break;
    case 'ê': case 'Ê': { // pomarańczowe filary pod daszkiem: z lewej godło, z prawej czerwona tablica
      R('#e9e9e4', X, Y, 16, 16); R('#cfcfca', X, Y, 16, 3);
      const px = c === 'ê' ? X + 9 : X + 2;
      R('#f2a43a', px, Y, 5, 13); R('#d98a22', px + 3, Y, 2, 13); R('#b9b4ae', px, Y + 13, 5, 3); R('#9a958f', px + 1, Y + 14, 1, 1);
      if (c === 'ê') { // godło na okrągłej tarczy: biały orzeł w złotej koronie na czerwonym tle
        cx.fillStyle = '#d9d9d4'; cx.beginPath(); cx.arc(X + 4.5, Y + 7.5, 4.5, 0, Math.PI * 2); cx.fill();
        cx.fillStyle = '#c4202a'; cx.beginPath(); cx.arc(X + 4.5, Y + 7.5, 3.5, 0, Math.PI * 2); cx.fill();
        R('#ffd23f', X + 4, Y + 5, 1, 1); R('#ffffff', X + 3, Y + 6, 3, 3); R('#ffffff', X + 2, Y + 7, 1, 1); R('#ffffff', X + 6, Y + 7, 1, 1);
        R('#ffffff', X + 4, Y + 9, 1, 1);
      } else { // czerwona tablica PRZEDSZKOLE NR 14
        R('#8a1218', X + 3, Y + 1, 12, 7); R('#c4202a', X + 4, Y + 1, 10, 6);
        R('#ffffff', X + 5, Y + 2, 8, 1); R('#ffffff', X + 6, Y + 4, 2, 1); R('#ffffff', X + 9, Y + 4, 3, 1);
        R('#ffd23f', X + 5, Y + 6, 8, 1);
      }
      break;
    }
    case 'ß': // szare schodki przed wejściem; z lewej czarna poręcz
      R('#c4c7cc', X, Y, 16, 16);
      for (let i = 0; i < 3; i++) { R('#a9adb4', X, Y + 4 + i * 5, 16, 1); R('#dfe1e4', X, Y + 5 + i * 5, 16, 1); }
      if (tile(x - 1, y) !== 'ß') {
        R('#2f3338', X + 1, Y - 6, 1, 20); R('#2f3338', X + 1, Y - 6, 4, 1); R('#2f3338', X + 1, Y + 6, 3, 1);
        R('#2f3338', X + 3, Y - 6, 1, 3);
      }
      break;
    case 'ø': { // podjazd: obłożony szarym kamieniem, z czarną poręczą na słupkach
      R('#b9bdc4', X, Y, 16, 5); R('#d2d5da', X, Y, 16, 1);
      R('#8d939c', X, Y + 5, 16, 11);
      for (let i = 0; i < 3; i++) {
        const o = ((x * 7 + i * 5) % 12);
        R('#6b7078', X + o, Y + 7 + i * 3, 4, 1); R('#a8adb5', X + ((o + 7) % 13), Y + 8 + i * 3, 3, 1);
      }
      R('#5f646c', X, Y + 6, 16, 1); R('#5f646c', X, Y + 11, 16, 1);
      R('#2f3338', X, Y - 6, 16, 1); R('#2f3338', X, Y - 2, 16, 1); // poręcz
      R('#2f3338', X + 3, Y - 6, 1, 8); R('#2f3338', X + 11, Y - 6, 1, 8);
      break;
    }
    case 'ñ': { // niski metalowy płot (ciemne pręty między poprzeczkami)
      grass();
      const F = '#3a3f46', hz = 'ñp'.includes(tile(x - 1, y)) || 'ñp'.includes(tile(x + 1, y));
      const vt = tile(x, y - 1) === 'ñ' || tile(x, y + 1) === 'ñ';
      if (hz || !vt) {
        const l = tile(x - 1, y) === 'ñ' ? 0 : 7, r = tile(x + 1, y) === 'ñ' ? 16 : 9;
        R(F, X + l, Y + 6, r - l, 1); R(F, X + l, Y + 12, r - l, 1);
        for (let i = 1; i < 16; i += 3) if (i >= l - 1 && i < r) R(F, X + i, Y + 5, 1, 9);
        if (tile(x - 1, y) === 'p') R('#2f3338', X, Y + 3, 2, 11); // słupki furtki
        if (tile(x + 1, y) === 'p') R('#2f3338', X + 14, Y + 3, 2, 11);
      }
      if (vt) {
        const t = tile(x, y - 1) === 'ñ' ? 0 : 6, b = tile(x, y + 1) === 'ñ' ? 16 : 13;
        R(F, X + 6, Y + t, 1, b - t); R(F, X + 9, Y + t, 1, b - t);
        for (let i = 1; i < 16; i += 3) if (i >= t && i < b) R(F, X + 5, Y + i, 6, 1);
      }
      break;
    }
    case 'å': // świerk
      grass();
      R('#6b4226', X + 7, Y + 12, 2, 4);
      R('#1f6b3f', X + 6, Y - 3, 4, 3); R('#1f6b3f', X + 4, Y, 8, 3); R('#1f6b3f', X + 3, Y + 3, 10, 3);
      R('#1f6b3f', X + 2, Y + 6, 12, 3); R('#1f6b3f', X + 1, Y + 9, 14, 3);
      R('#2f8f4f', X + 6, Y, 2, 1); R('#2f8f4f', X + 4, Y + 3, 3, 1); R('#2f8f4f', X + 3, Y + 6, 3, 1); R('#2f8f4f', X + 2, Y + 9, 4, 1);
      R('#174f2f', X + 9, Y + 4, 3, 1); R('#174f2f', X + 10, Y + 10, 4, 1);
      break;

    // ---------- przedszkole w środku ----------
    case 'ë': { // szafki w szatni: każda szafka ma swój obrazek
      on();
      R('#c98f55', X, Y - 6, 16, 20); R('#e0a96a', X, Y - 6, 16, 1);
      for (let i = 0; i < 2; i++) {
        const a = X + 1 + i * 8, col = LOCKERS[(x * 2 + i) % LOCKERS.length];
        R(col, a, Y - 5, 6, 17); R(shade(col, 0.85), a, Y + 10, 6, 2);
        R('#ffffff', a + 1, Y - 3, 4, 4); R(LOCKERS[(x * 2 + i + 2) % LOCKERS.length], a + 2, Y - 2, 2, 2); // obrazek
        R('#5a3a22', a + 4, Y + 3, 1, 2); // gałka
      }
      R('#8b5a34', X, Y + 12, 16, 2);
      break;
    }
    case 'ï': // ławeczka w szatni, a pod nią kapcie
      on(); R('#b5793f', X + 1, Y + 5, 14, 4); R('#d9995a', X + 1, Y + 5, 14, 1);
      R('#8b5a34', X + 2, Y + 9, 2, 5); R('#8b5a34', X + 12, Y + 9, 2, 5);
      R('#e06d9e', X + 5, Y + 11, 2, 4); R('#e06d9e', X + 8, Y + 11, 2, 4); R('#ffb6cf', X + 5, Y + 11, 2, 1); R('#ffb6cf', X + 8, Y + 11, 2, 1);
      break;
    case 'õ': { // biurko pani dyrektor: z lewej komputer, z prawej papiery i kubek
      on();
      const l = tile(x - 1, y) !== 'õ';
      R('#8b5a34', X, Y + 4, 16, 10); R('#a46c40', X, Y + 4, 16, 2); R('#6b4226', X, Y + 13, 16, 2);
      if (l) { R('#5a3a22', X, Y + 4, 1, 11); R('#2a2a34', X + 3, Y - 4, 10, 8); R('#8fd3ff', X + 4, Y - 3, 8, 6); R('#c9ecff', X + 5, Y - 2, 2, 1); R('#2a2a34', X + 7, Y + 4, 2, 1); R('#d9dee5', X + 3, Y + 7, 10, 2); }
      else { R('#5a3a22', X + 15, Y + 4, 1, 11); R('#ffffff', X + 2, Y + 6, 7, 5); R('#d9dee5', X + 3, Y + 7, 5, 1); R('#d9dee5', X + 3, Y + 9, 4, 1); R('#e5484d', X + 11, Y + 5, 3, 3); R('#b8323a', X + 14, Y + 6, 1, 1); }
      break;
    }
    case 'œ': // duży zielony kwiatek w pomarańczowej doniczce
      on(); R('#c0602a', X + 5, Y + 10, 6, 5); R('#e07a3a', X + 5, Y + 10, 6, 1);
      R('#2f8f4f', X + 3, Y + 1, 10, 9); R('#2f8f4f', X + 1, Y + 4, 3, 4); R('#2f8f4f', X + 12, Y + 3, 3, 4);
      R('#3fae5a', X + 5, Y + 2, 3, 4); R('#3fae5a', X + 9, Y + 5, 2, 3);
      break;
    case 'Ü': // rysunki dzieci na ścianie: słoneczko i domek
      wallFace();
      R('#ffffff', X + 2, Y + 3, 5, 6); R('#ffffff', X + 9, Y + 4, 5, 6);
      R('#ffd23f', X + 3, Y + 4, 2, 2); R('#3fae5a', X + 2, Y + 8, 5, 1); R('#4aa3f0', X + 5, Y + 4, 1, 1);
      R('#e5484d', X + 10, Y + 5, 3, 2); R('#f2a541', X + 10, Y + 7, 3, 2); R('#8b5a34', X + 11, Y + 8, 1, 1);
      R('#e5484d', X + 4, Y + 3, 1, 1); R('#3b82f6', X + 11, Y + 4, 1, 1); // pinezki
      break;
    case 'Ÿ': { // tablica korkowa w sali Malinek; rysunek Helenki wisi na niej, gdy przypnie go pani Agnieszka
      wallFace();
      R('#8b5a34', X + 1, Y + 2, 14, 11); R('#d9a86a', X + 2, Y + 3, 12, 9);
      R('#ffffff', X + 3, Y + 4, 4, 3); R('#ffd23f', X + 4, Y + 5, 1, 1);
      R('#ffffff', X + 3, Y + 8, 4, 3); R('#3fae5a', X + 3, Y + 10, 4, 1); R('#e5484d', X + 5, Y + 9, 1, 1);
      if (G.S.q.malinki === 4) {
        R('#ffffff', X + 8, Y + 4, 5, 7);
        R('#3fae5a', X + 10, Y + 5, 1, 1); R('#e5484d', X + 9, Y + 6, 3, 3); R('#e05a9a', X + 10, Y + 7, 1, 1); R('#e05a9a', X + 9, Y + 6, 1, 1); R('#e5484d', X + 10, Y + 9, 1, 1);
        R('#3b82f6', X + 10, Y + 4, 1, 1);
      }
      break;
    }
    case 'ÿ': { // niski stolik z krzesełkami; na lewej części kubek z kredkami
      on();
      const l = tile(x - 1, y) !== 'ÿ', rr = tile(x + 1, y) !== 'ÿ', a = X + (l ? 1 : 0), w = 16 - (l ? 1 : 0) - (rr ? 1 : 0);
      R(l ? '#e5484d' : '#3b82f6', X + 5, Y - 2, 6, 4); // krzesełko z tyłu
      R('#c9a06a', a, Y + 3, w, 9); R('#f0d3a3', a, Y + 3, w, 7); R('#fbe6c2', a, Y + 3, w, 1);
      R('#a8804a', X + (l ? 2 : 13), Y + 12, 1, 3);
      R(l ? '#ffd23f' : '#3fae5a', X + 5, Y + 12, 6, 4); R(shade(l ? '#ffd23f' : '#3fae5a', 0.8), X + 5, Y + 15, 6, 1); // krzesełko z przodu
      if (l && !G.S.draw) { R('#4aa3f0', X + 3, Y + 4, 3, 4); R('#e5484d', X + 3, Y + 2, 1, 2); R('#ffd23f', X + 4, Y + 3, 1, 1); R('#3fae5a', X + 5, Y + 2, 1, 2); }
      break;
    }
    case 'ú': // półka z zabawkami: klocki, piłka, miś i autko
      on(); R('#c9a06a', X, Y + 1, 16, 14); R('#f0d3a3', X + 1, Y + 2, 14, 12);
      R('#c9a06a', X, Y + 7, 16, 1); R('#8b6a40', X, Y + 14, 16, 2);
      R('#e5484d', X + 2, Y + 3, 3, 4); R('#3b82f6', X + 5, Y + 4, 3, 3); R('#ffd23f', X + 11, Y + 3, 3, 4); R('#fff6', X + 11, Y + 3, 1, 1);
      if (hash(x, y) % 2) { R('#d39a5a', X + 2, Y + 9, 4, 5); R('#d39a5a', X + 2, Y + 8, 1, 1); R('#d39a5a', X + 5, Y + 8, 1, 1); R('#3fae5a', X + 8, Y + 10, 6, 3); R('#2a2a34', X + 9, Y + 13, 1, 1); R('#2a2a34', X + 12, Y + 13, 1, 1); }
      else { R('#ff9fc8', X + 3, Y + 8, 3, 6); R('#f2c45a', X + 3, Y + 8, 3, 1); R('#8a5cf0', X + 9, Y + 9, 5, 5); R('#b98cf5', X + 9, Y + 9, 5, 1); }
      break;
    case 'ù': { // leżaczek z maluszkiem: z przytulanką maluszek śpi (Z z z), bez niej wierci się i nie śpi
      on();
      const sl = G.S.naps[x + ',' + y], h = hash(x, y);
      const hair = ['#6b3f22', '#f2c45a', '#2e2024', '#d4602a'][h % 4], cover = ['#ff9fc8', '#b5f0a0', '#ffd27a', '#c9b8ff'][h % 4];
      R('#2a5fae', X + 1, Y + 1, 14, 14); R('#4aa3f0', X + 2, Y + 2, 12, 12); // rama i materiał
      R('#2a5fae', X + 2, Y + 14, 2, 2); R('#2a5fae', X + 12, Y + 14, 2, 2);
      R('#ffffff', X + 4, Y + 2, 8, 4); // poduszka
      const wig = sl ? 0 : Math.round(Math.sin(G.clock * 6 + h)); // maluszek się wierci
      R(hair, X + 5 + wig, Y + 2, 6, 2); R('#f3cfb3', X + 6 + wig, Y + 3, 4, 3);
      R(cover, X + 3, Y + 6, 10, 7); R(shade(cover, 0.85), X + 3, Y + 12, 10, 1);
      if (sl) {
        R('#2a1a2e', X + 6, Y + 4, 1, 1); R('#2a1a2e', X + 9, Y + 4, 1, 1); // zamknięte oczka
        blit(cx, ITEM.plush, X + 8, Y + 4, IPAL); // przytula przytulankę
        const k = Math.floor(G.clock * 1.5) % 3;
        zz('#3b2a6e', X + 11, Y - 3);
        if (k > 0) zz('#3b2a6e', X + 13, Y - 7);
      } else {
        R('#2a1a2e', X + 6 + wig, Y + 4, 1, 1); R('#2a1a2e', X + 9 + wig, Y + 4, 1, 1); R('#ffffff', X + 6 + wig, Y + 3, 1, 1); R('#ffffff', X + 9 + wig, Y + 3, 1, 1);
        R('#f3cfb3', X + 12, Y + 5 - Math.abs(wig), 1, 3); // rączka do góry
      }
      break;
    }
    case 'ì': case 'í': case 'î': { // drzwi do sal z obrazkiem grupy
      const [col, icon] = DOOR_SIGN[c];
      R('#5b3a5e', X, Y, 16, 16);
      R(col, X + 2, Y + 1, 12, 15); R(shade(col, 0.82), X + 2, Y + 13, 12, 3);
      R('#ffffff', X + 3, Y + 2, 10, 10); blit(cx, ITEM[icon], X + 4, Y + 3, IPAL);
      R('#2a1a2e', X + 11, Y + 12, 2, 2);
      break;
    }

    // ---------- nad morzem: parking w lesie, wydmy, molo, plaża i morze ----------
    case 'Ť': // sosna: rudy pień i ciemna, nierówna korona z kępek igieł
      grass();
      R('#0002', X + 3, Y + 13, 10, 3);
      R('#8a4a2a', X + 7, Y + 8, 2, 8); R('#c0602a', X + 7, Y + 8, 1, 5); R('#8a4a2a', X + 9, Y + 9, 2, 1);
      R('#1f5a32', X + 2, Y + 1, 12, 7); R('#1f5a32', X + 4, Y, 8, 1); R('#1f5a32', X + 1, Y + 3, 1, 4); R('#1f5a32', X + 14, Y + 2, 1, 4);
      R('#1f5a32', X + 2, Y + 8, 5, 2); R('#1f5a32', X + 9, Y + 7, 6, 2);
      R('#2f7a44', X + 3, Y + 1, 4, 2); R('#2f7a44', X + 9, Y + 2, 4, 2); R('#2f7a44', X + 2, Y + 5, 3, 1); R('#2f7a44', X + 10, Y + 7, 3, 1);
      R('#174a28', X + 6, Y + 5, 5, 2); R('#174a28', X + 3, Y + 9, 3, 1);
      break;
    case 'ţ': // drogowskaz: na tabliczce morskie fale i strzałka w prawo, na ścieżkę przez las
      grass();
      R('#0002', X + 5, Y + 14, 6, 2);
      R('#6b4226', X + 7, Y + 6, 2, 10);
      R('#8b5a34', X + 1, Y + 1, 14, 8); R('#f4f0e6', X + 2, Y + 2, 12, 6);
      R('#3b82f6', X + 3, Y + 3, 2, 1); R('#3b82f6', X + 5, Y + 4, 2, 1); R('#3b82f6', X + 3, Y + 5, 2, 1); R('#3b82f6', X + 5, Y + 6, 2, 1);
      R('#e5484d', X + 8, Y + 4, 4, 2); R('#e5484d', X + 11, Y + 3, 1, 4); R('#e5484d', X + 12, Y + 4, 1, 2);
      break;
    case 'ş': { // wydma: piasek z kępkami trawy, która kołysze się na wietrze
      sand();
      const h = hash(x, y), sw = Math.round(Math.sin(G.clock * 2 + x * 0.7 + y));
      R('#ead08a', X, Y + 12, 16, 4);
      for (const [a, b] of [[h % 5 + 1, 7], [(h * 3) % 6 + 8, 11], [(h * 5) % 9 + 3, 15]]) { // kępka trawy
        R('#8fae3a', X + a, Y + b - 4, 1, 4); R('#6b8f2a', X + a + 1, Y + b - 5, 1, 5); R('#a8c84a', X + a + 2, Y + b - 3, 1, 3);
        R('#6b8f2a', X + a + 1 + sw, Y + b - 6, 1, 1);
      }
      break;
    }
    case 'Ŵ': { // głębokie morze: fale płyną w stronę brzegu
      R('#2a7fd0', X, Y, 16, 16);
      if (tile(x, y - 1) === 'ŵ') { R('#4aa6e0', X, Y, 16, 3); R('#3a94da', X, Y + 3, 16, 2); }
      const k = (Math.floor(G.clock * 2) + x + y) % 4;
      R('#9fd8ff', X + 2 + k * 2, Y + 4 + (k % 2) * 6, 5, 1); R('#4f9fe0', X + 3 + k * 2, Y + 5 + (k % 2) * 6, 3, 1);
      R('#6cbcf0', X + 10 - k, Y + 12 - (k % 2) * 8, 3, 1);
      break;
    }
    case 'ŵ': { // płycizna: przez wodę widać piasek, a przy brzegu fala raz podpływa, raz się cofa
      R('#7fd3e3', X, Y, 16, 16);
      const h = hash(x, y);
      R('#a6e3ec', X + h + 1, Y + ((h * 3) % 10) + 3, 4, 1); R('#a6e3ec', X + ((h * 5) % 10) + 2, Y + ((h * 7) % 8) + 6, 3, 1);
      if (below === 'Ŵ') { R('#62c3dd', X, Y + 12, 16, 4); R('#4aa6e0', X, Y + 15, 16, 1); }
      if (tile(x, y - 1) === 'S') { // biała piana na brzegu
        const f = Math.round((Math.sin(G.clock * 1.6 + x * 0.4) + 1) * 1.5);
        R('#ffffff', X, Y, 16, 1 + f); R('#d8f4f8', X, Y + 1 + f, 16, 1);
        for (let i = (x + Math.floor(G.clock * 2)) % 4; i < 16; i += 4) R('#ffffff', X + i, Y + 1 + f, 2, 1);
      }
      const k = (Math.floor(G.clock * 2) + x + y) % 4;
      R('#c9f0f6', X + 3 + k * 2, Y + 7 + (k % 2) * 4, 3, 1); // błysk słońca na wodzie
      break;
    }
    case '≡': { // deski mola; brzeg pomostu od strony wydm (tam, gdzie nie ma barierki ani ścieżki)
      deck();
      const edge = (dx, dy) => !'≡ĦŝpĽ'.includes(tile(x + dx, y + dy));
      if (edge(0, -1)) R('#8b5a34', X, Y, 16, 2);
      if (edge(0, 1)) R('#8b5a34', X, Y + 14, 16, 2);
      if (edge(-1, 0)) R('#8b5a34', X, Y, 2, 16);
      if (edge(1, 0)) R('#8b5a34', X + 14, Y, 2, 16);
      break;
    }
    case 'Ħ': { // barierka mola: drewniana poręcz na słupkach od strony plaży i morza
      deck();
      const out = (dx, dy) => !'≡Ħŝ'.includes(tile(x + dx, y + dy));
      const bar = (a, b, w, h) => { R('#6b4226', X + a, Y + b, w, h); R('#a46c40', X + a + (w > 3 ? 0 : 1), Y + b + (w > 3 ? 1 : 0), w > 3 ? w : 1, w > 3 ? 1 : h); };
      const post = (a, b) => { R('#4a2e1a', X + a, Y + b, 3, 3); R('#8b5a34', X + a, Y + b, 3, 1); };
      if (out(0, -1)) { bar(0, 0, 16, 3); post(1, 0); post(9, 0); }
      if (out(0, 1)) { bar(0, 13, 16, 3); post(1, 13); post(9, 13); }
      if (out(-1, 0)) { bar(0, 0, 3, 16); post(0, 1); post(0, 9); }
      if (out(1, 0)) { bar(13, 0, 3, 16); post(13, 1); post(13, 9); }
      // narożnik od zewnątrz (barierka skręca): sam słupek
      for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
        if (out(dx, dy) && !out(dx, 0) && !out(0, dy)) post(dx < 0 ? 0 : 13, dy < 0 ? 0 : 13);
      break;
    }
    case 'ŝ': { // schodki z mola na plażę: stopnie coraz niżej, po bokach belki z poręczą
      const cols = ['#e0b072', '#cf9c5e', '#bd8a4e', '#a8773f'];
      for (let i = 0; i < 4; i++) { R(cols[i], X + 2, Y + i * 4, 12, 4); R('#7a4a22', X + 2, Y + i * 4 + 3, 12, 1); }
      R('#6b4226', X, Y, 2, 16); R('#6b4226', X + 14, Y, 2, 16);
      R('#a46c40', X, Y, 1, 16); R('#a46c40', X + 15, Y, 1, 16);
      break;
    }
    case 'Ľ': { // budka z lodami 3×2: górny rząd stoi na wydmie, dolny na molo; każdy kafelek rysuje swój kawałek
      const c0 = blockCol('Ľ', x, y), r0 = blockRow('Ľ', x, y);
      if (r0 === 0) sand(); else deck();
      // gdy Helenka ma już wszystkie monety, a lodów jeszcze nie kupiła, szyld mruga na złoto
      const blink = G.S.q.lody === 0 && beachCoins() >= ICE_NEED && Math.floor(G.clock * 3) % 2;
      cx.save(); cx.beginPath(); cx.rect(X, Y, 16, 16); cx.clip();
      iceKiosk(cx, X - c0 * 16, Y - r0 * 16, blink);
      cx.restore();
      break;
    }
    case 'ŕ': { // parawan w paski na drewnianych kijkach (każdy parawan ma swój kolor)
      sand();
      const col = WINDBREAK[(x - blockCol('ŕ', x, y) + y) % WINDBREAK.length];
      R('#0002', X, Y + 13, 16, 3);
      for (let i = 0; i < 16; i += 4) R((x * 4 + i / 4) % 2 ? '#ffffff' : col, X + i, Y + 3, 4, 10);
      R(shade(col, 0.78), X, Y + 12, 16, 1);
      R('#8b5a34', X + 1, Y + 1, 1, 14); R('#8b5a34', X + 9, Y + 1, 1, 14);
      if (tile(x + 1, y) !== 'ŕ') R('#8b5a34', X + 15, Y + 1, 1, 14);
      break;
    }
    case 'ž': // zamek z piasku: trzy wieże, mur z bramą i różowa chorągiewka
      sand();
      R('#0002', X + 1, Y + 14, 15, 2);
      R('#d9b45a', X + 2, Y + 8, 12, 7); R('#e8c873', X + 2, Y + 8, 12, 1);
      R('#d9b45a', X + 1, Y + 5, 4, 10); R('#d9b45a', X + 11, Y + 5, 4, 10); R('#d9b45a', X + 6, Y + 2, 4, 13);
      for (const a of [1, 3, 11, 13]) R('#d9b45a', X + a, Y + 4, 1, 1);
      R('#d9b45a', X + 6, Y + 1, 1, 1); R('#d9b45a', X + 9, Y + 1, 1, 1);
      R('#e8c873', X + 1, Y + 5, 4, 1); R('#e8c873', X + 11, Y + 5, 4, 1); R('#e8c873', X + 6, Y + 2, 4, 1);
      R('#a8853a', X + 7, Y + 11, 2, 4); R('#a8853a', X + 2, Y + 8, 1, 1); R('#a8853a', X + 13, Y + 9, 1, 1);
      R('#6b4226', X + 8, Y - 4, 1, 6); R('#ff6fa5', X + 9, Y - 4, 3, 2); R('#ff6fa5', X + 9, Y - 2, 1, 1);
      break;

    // ---------- u wujka Ernesta, z zewnątrz (zimą, w śniegu) ----------
    case 'ç': snow(); break;
    case 'Ç': // świerk przykryty śniegiem
      snow(); R('#0002', X + 3, Y + 14, 10, 2); R('#5a3a22', X + 7, Y + 13, 2, 3);
      for (let i = 0; i < 4; i++) {
        const w = 4 + i * 3, a = X + 8 - Math.ceil(w / 2), b = Y + 1 + i * 3;
        R('#1f5a3a', a, b, w, 3); R('#2f7a4a', a + 1, b + 1, Math.max(1, w - 3), 1); R('#ffffff', a + 1, b, w - 2, 1);
      }
      R('#ffffff', X + 7, Y, 2, 1);
      break;
    case 'Ì': // zaspa: z niej Helenka lepi śnieżki (obok leży już jedna gotowa)
      snow(); R('#d5e1ee', X + 1, Y + 12, 14, 3);
      R('#ffffff', X + 2, Y + 6, 12, 8); R('#ffffff', X + 4, Y + 4, 8, 2); R('#ffffff', X + 6, Y + 3, 4, 1);
      R('#e3ecf6', X + 9, Y + 6, 4, 7); R('#f4f8fc', X + 4, Y + 5, 3, 2);
      R('#ffffff', X + 12, Y + 11, 3, 3); R('#cfdceb', X + 13, Y + 13, 2, 1);
      break;
    case 'Î': { // bałwan z garnkiem na głowie, marchewkowym nosem i rękami z patyków
      snow();
      const ball = (a, b, r) => { cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(X + a, Y + b, r, 0, Math.PI * 2); cx.fill(); };
      R('#0002', X + 2, Y + 14, 12, 2);
      ball(8, 10.5, 5); ball(8, 3.5, 3.8); ball(8, -2.5, 3);
      R('#dfe8f3', X + 11, Y + 8, 1, 5); R('#dfe8f3', X + 10, Y + 2, 1, 3);
      for (const b of [2, 5, 9]) R('#2a2a34', X + 7, Y + b, 2, 1);                // guziki z węgielków
      R('#2a2a34', X + 6, Y - 4, 1, 1); R('#2a2a34', X + 9, Y - 4, 1, 1);         // oczy
      R('#f28c28', X + 8, Y - 2, 4, 1); R('#f28c28', X + 8, Y - 3, 2, 1);         // nos z marchewki
      R('#6b7078', X + 4, Y - 6, 8, 1); R('#8a8f99', X + 5, Y - 9, 6, 3); R('#a3a8b0', X + 5, Y - 9, 6, 1); // garnek
      R('#6b4226', X + 1, Y + 3, 3, 1); R('#6b4226', X, Y + 2, 1, 1); R('#6b4226', X + 12, Y + 3, 3, 1); R('#6b4226', X + 15, Y + 2, 1, 1);
      break;
    }
    case 'Ã': { // grafitowy dach w śniegu; nad ścianą wiszą kolorowe lampki
      const h = hash(x, y);
      R('#3c4048', X, Y, 16, 16);
      for (let j = 0; j < 4; j++) {
        R('#2f333a', X, Y + j * 4 + 3, 16, 1);
        for (let k = (j + x) % 2 ? 4 : 0; k < 16; k += 8) R('#2f333a', X + k, Y + j * 4, 1, 3);
      }
      if (!XROOF.includes(tile(x, y - 1))) { // na górze dachu gruba czapa śniegu
        R('#ffffff', X, Y, 16, 5); R('#e3ecf6', X, Y + 5, 16, 1); R('#ffffff', X + (h % 6) + 2, Y + 5, 4, 2);
      } else R('#e9eef5', X + h + 1, Y + 6, 4, 1);
      if (!XROOF.includes(tile(x - 1, y))) { R('#2a2d33', X, Y, 2, 16); R('#ffffff', X, Y, 2, 5); }
      if (!XROOF.includes(tile(x + 1, y))) { R('#2a2d33', X + 14, Y, 2, 16); R('#ffffff', X + 14, Y, 2, 5); }
      if (!XROOF.includes(tile(x, y + 1)) || XWALL.includes(tile(x, y + 1))) { // okap nad ścianą i lampki
        R('#2a2d33', X, Y + 11, 16, 2);
        roofLights(cx, X, Y, x, G.clock);
      }
      break;
    }
    case 'Â': { // szczyt domu: biały trójkąt (2 kafelki) z grafitowym brzegiem przykrytym śniegiem
      snow();
      const left = tile(x + 1, y) === 'Â';
      for (let i = 0; i < 16; i++) {
        const top = left ? 15 - i : i; // tu w tej kolumnie biegnie brzeg dachu
        if (top < 14) R('#f3f2ee', X + i, Y + top + 2, 1, 14 - top);
        R('#2a2d33', X + i, Y + top, 1, 2); if (top > 0) R('#ffffff', X + i, Y + top - 1, 1, 1);
      }
      break;
    }
    case 'Õ': { // szczyt z okienkiem na poddaszu (okno na środku dwóch kafelków)
      xWall();
      const left = tile(x + 1, y) === 'Õ', wx = left ? X + 10 : X - 6;
      R('#2a2d33', left ? X : X + 14, Y, 2, 16);
      R('#2e3138', wx, Y + 3, 12, 11); xGlass(cx, wx + 1, Y + 4, 10, 9); R('#2e3138', wx + 5, Y + 4, 2, 9);
      R('#d8d6d0', wx - 1, Y + 14, 14, 1);
      break;
    }
    case 'È': // biała ściana (przy dachu z grafitowym brzegiem szczytu)
      xWall();
      if (tile(x - 1, y) === 'Ã') R('#2a2d33', X, Y, 2, 16);
      if (tile(x + 1, y) === 'Ã') R('#2a2d33', X + 14, Y, 2, 16);
      break;
    case 'É': // okno w ciemnej ramie (wieczorem świeci się w nim ciepłe światło)
      xWall(); R('#2e3138', X + 3, Y + 1, 10, 11); xGlass(cx, X + 4, Y + 2, 8, 9); R('#2e3138', X + 7, Y + 2, 2, 9);
      R('#d8d6d0', X + 2, Y + 12, 12, 1);
      break;
    case 'Ë': { // grafitowe drzwi z przeszkleniem i świątecznym wieńcem
      xWall(); R('#33363e', X + 3, Y + 1, 10, 15); R('#3f434c', X + 4, Y + 2, 8, 14);
      R(evening() ? '#ffd98a' : '#8fb3cf', X + 10, Y + 3, 1, 10); R('#c7ccd6', X + 5, Y + 10, 2, 1);
      for (const [a, b] of [[6, 2], [7, 2], [8, 2], [9, 2], [5, 3], [10, 3], [5, 4], [10, 4], [5, 5], [10, 5], [6, 6], [9, 6], [7, 6], [8, 6]])
        R('#2f7a4a', X + a, Y + b, 1, 1);
      R('#e5484d', X + 6, Y + 3, 1, 1); R('#ffd23f', X + 9, Y + 4, 1, 1); R('#e5484d', X + 9, Y + 2, 1, 1);
      R('#e5484d', X + 7, Y + 7, 2, 2); R('#e5484d', X + 6, Y + 9, 1, 2); R('#e5484d', X + 9, Y + 9, 1, 2); // kokarda
      break;
    }
    case 'Ò': { // biały budynek obok: płaski dach w śniegu, okienka, cokół
      R('#ecebe6', X, Y, 16, 16);
      const top = tile(x, y - 1) !== 'Ò', bot = tile(x, y + 1) !== 'Ò';
      if (top) { R('#ffffff', X, Y, 16, 4); R('#9aa0aa', X, Y + 4, 16, 1); }
      if (tile(x - 1, y) !== 'Ò') R('#d6d4ce', X, Y, 1, 16);
      if (tile(x + 1, y) !== 'Ò') R('#c9c7c1', X + 15, Y, 1, 16);
      if (bot) R('#7d828c', X, Y + 13, 16, 3);
      else if (x % 2 && y % 2 === 0) { R('#2e3138', X + 4, Y + 6, 8, 8); xGlass(cx, X + 5, Y + 7, 6, 6); }
      break;
    }
    case 'Ù': // ciemna furtka obok podjazdu
      snow();
      R('#2e3138', X, Y + 2, 2, 14); R('#2e3138', X + 14, Y + 2, 2, 14); R('#ffffff', X, Y + 1, 2, 1); R('#ffffff', X + 14, Y + 1, 2, 1);
      R('#3f434c', X + 2, Y + 4, 12, 1); R('#3f434c', X + 2, Y + 12, 12, 1);
      for (let i = 3; i < 14; i += 2) R('#3f434c', X + i, Y + 4, 1, 9);
      R('#c7ccd6', X + 11, Y + 8, 2, 1);
      break;
    case 'Û': // podjazd z szarej kostki (odśnieżony), przy brzegach śnieg
      R('#aaa49b', X, Y, 16, 16);
      for (let j = 0; j < 4; j++) {
        R('#958f86', X, Y + j * 4 + 3, 16, 1);
        for (let k = (j + y) % 2 ? 2 : 0; k < 16; k += 4) R('#958f86', X + k, Y + j * 4, 1, 3);
      }
      if (tile(x - 1, y) === 'ç') R('#eef4fb', X, Y, 2, 16);
      if (tile(x + 1, y) === 'ç') R('#eef4fb', X + 14, Y, 2, 16);
      if (tile(x, y + 1) === 'ç') R('#eef4fb', X, Y + 14, 16, 2);
      break;
    case 'Ö': // betonowy płot z okrągłymi dziurkami, na nim czapa śniegu
      snow();
      R('#c9c6bf', X, Y + 4, 16, 12); R('#b3b0a8', X, Y + 4, 16, 2); R('#ffffff', X, Y + 2, 16, 2);
      if (x % 3 === 0) R('#a5a29a', X, Y + 4, 2, 12); // słupek
      for (const a of [4, 11]) { R('#8d8a83', X + a - 1, Y + 8, 3, 3); R('#8d8a83', X + a - 2, Y + 9, 5, 1); R('#8d8a83', X + a, Y + 7, 1, 5); }
      break;
    case 'Ø': // biała skrzynka z prądem (piorunek)
      snow(); R('#0002', X + 3, Y + 14, 11, 2);
      R('#b9bcc4', X + 3, Y + 1, 10, 14); R('#f2f2ee', X + 4, Y + 2, 8, 12); R('#ffffff', X + 3, Y, 10, 1);
      R('#f2b632', X + 7, Y + 5, 2, 1); R('#f2b632', X + 6, Y + 6, 2, 1); R('#f2b632', X + 7, Y + 7, 2, 1);
      break;

    // ---------- u wujka Ernesta w środku ----------
    case 'ā': case 'ă': case 'ē': case 'ė': case 'ī': case 'ō': case 'ū': room(c); break;
    case 'Č': case 'Ţ': on(); break; // choinkę i stół wigilijny rysuje js/render.js (xmasTree niżej)
    case 'š': { // wersalka w kształcie litery L, z oparciem przy ścianie
      on();
      const up = tile(x, y - 1) !== 'š', dn = tile(x, y + 1) !== 'š', lw = tile(x - 1, y) === 'W', rt = tile(x + 1, y) !== 'š';
      R('#4f6f9f', X, Y, 16, 16);
      R('#6f8fc0', X + (lw ? 5 : 0), Y + (up && lw ? 4 : 1), 16 - (lw ? 5 : 0) - (rt && !lw ? 3 : 0), 15 - (up && lw ? 3 : 0) - (dn ? 3 : 0));
      if (lw) R('#3f5a85', X, Y, 5, 16);
      if (up && lw) R('#3f5a85', X, Y, 16, 4);
      if (dn) R('#3f5a85', X, Y + 13, 16, 3);
      if (rt && !lw) R('#3f5a85', X + 13, Y, 3, 16);
      R('#8aa6d6', X + (lw ? 7 : 3), Y + (up && lw ? 6 : 3), 4, 1);
      break;
    }
    case 'ť': { // telewizor na szafce: leci bajka o Mikołaju – sanie z reniferem jadą przez ekran
      on();
      R('#6b4a2e', X + 1, Y + 9, 14, 6); R('#8a6038', X + 1, Y + 9, 14, 2); R('#4a321e', X + 7, Y + 11, 2, 2);
      R('#2a2a34', X + 1, Y - 3, 14, 12);
      R('#1f2f6b', X + 2, Y - 2, 12, 9); R('#ffffff', X + 2, Y + 5, 12, 2);
      R('#ffd23f', X + 3, Y - 1, 1, 1); R('#ffffff', X + 11, Y, 1, 1);
      const s = Math.floor(G.clock * 3) % 12;
      cx.save(); cx.beginPath(); cx.rect(X + 2, Y - 2, 12, 9); cx.clip();
      R('#e5484d', X + s - 3, Y + 2, 4, 2); R('#ffd23f', X + s - 3, Y + 4, 5, 1);
      R('#8b5a34', X + s + 2, Y + 1, 3, 2); R('#8b5a34', X + s + 2, Y + 3, 1, 1); R('#8b5a34', X + s + 4, Y + 3, 1, 1); R('#5a3a22', X + s + 4, Y, 1, 1);
      cx.restore();
      break;
    }
    case 'đ': // wysoka biała lodówka z magnesami
      on();
      R('#c7ccd6', X + 1, Y - 6, 14, 21); R('#f4f6f8', X + 2, Y - 6, 12, 20); R('#c7ccd6', X + 2, Y + 2, 12, 1);
      R('#9aa1ad', X + 11, Y - 3, 1, 4); R('#9aa1ad', X + 11, Y + 5, 1, 5);
      R('#e5484d', X + 4, Y - 4, 2, 2); R('#3fae5a', X + 7, Y - 2, 2, 2); R('#ffd23f', X + 5, Y + 6, 2, 2);
      break;
    case 'ď': { // zlew z kranem na blacie
      on();
      R('#c7ccd6', X + 1, Y, 15, 14); R('#9aa1ad', X + 1, Y + 12, 15, 2);
      R('#8a929c', X + 4, Y + 3, 9, 7); R('#aeb6c0', X + 5, Y + 4, 7, 5);
      R('#6b7078', X + 1, Y + 5, 4, 2); R('#6b7078', X + 4, Y + 6, 1, 2);
      if (Math.floor(G.clock * 2) % 3 === 0) R('#4aa3f0', X + 4, Y + 8, 1, 1); // kap!
      break;
    }
    case 'ĝ': { // łóżko Wiktorii: różowa rama, na poduszce pluszowy jednorożec, kołdra w serduszka
      on();
      const top = tile(x, y - 1) !== 'ĝ';
      R('#c0507e', X + 1, Y + (top ? 1 : 0), 14, top ? 15 : 14);
      if (top) {
        R('#e06d9e', X + 1, Y + 1, 14, 2); R('#ffffff', X + 3, Y + 4, 10, 6);
        R('#f4eefa', X + 8, Y + 3, 5, 5); R('#f2b632', X + 11, Y + 1, 1, 2); R('#ff9fc8', X + 8, Y + 3, 1, 3); R('#2a1a2e', X + 10, Y + 5, 1, 1);
      }
      const by = top ? 11 : 0;
      R('#b48ae0', X + 2, Y + by, 12, (top ? 16 : 12) - by); R('#c9a6f0', X + 2, Y + by, 12, 1);
      if (!top) {
        for (const [a, b] of [[4, 2], [9, 5], [5, 8]]) { R('#ff7eb6', X + a, Y + b, 1, 1); R('#ff7eb6', X + a + 2, Y + b, 1, 1); R('#ff7eb6', X + a, Y + b + 1, 3, 1); R('#ff7eb6', X + a + 1, Y + b + 2, 1, 1); }
        R('#a83e68', X + 1, Y + 13, 14, 3);
      }
      break;
    }
    case 'ğ': // szafa Wiktorii (zamknięta)
      on();
      R('#c98a4a', X + 1, Y - 6, 14, 21); R('#e0a868', X + 1, Y - 6, 14, 2);
      R('#a86d34', X + 8, Y - 4, 1, 17); R('#5a3a22', X + 6, Y + 3, 1, 3); R('#5a3a22', X + 10, Y + 3, 1, 3);
      R('#8a5a2a', X + 1, Y + 13, 14, 2);
      break;
    case 'ġ': { // okrągła pufa (każda ma inny kolor)
      on();
      const col = x % 2 ? '#ff7eb6' : '#4aa3f0';
      R('#0002', X + 3, Y + 12, 11, 3);
      cx.fillStyle = shade(col, 0.78); cx.beginPath(); cx.arc(X + 8, Y + 9, 6, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = col; cx.beginPath(); cx.arc(X + 8, Y + 7.5, 5.5, 0, Math.PI * 2); cx.fill();
      R('#ffffff', X + 5, Y + 4, 3, 1);
      break;
    }
    case 'ħ': // komoda w holu, na niej świąteczny stroik ze świeczką
      on();
      R('#8a5a2a', X + 1, Y + 3, 14, 12); R('#a8703a', X + 1, Y + 3, 14, 2);
      R('#6b4226', X + 2, Y + 8, 12, 1); R('#6b4226', X + 2, Y + 12, 12, 1);
      R('#d9b45a', X + 7, Y + 6, 2, 1); R('#d9b45a', X + 7, Y + 10, 2, 1);
      R('#2f7a4a', X + 3, Y + 1, 10, 3); R('#3f9a5a', X + 4, Y, 8, 1);
      R('#e5484d', X + 4, Y + 2, 1, 1); R('#ffd23f', X + 11, Y + 1, 1, 1); R('#e5484d', X + 12, Y + 2, 1, 1);
      R('#f2f0e6', X + 7, Y - 3, 2, 4); candle(cx, X + 7, Y - 5);
      break;
    case 'ŭ': { // rowerek do ćwiczeń (pedały się kręcą)
      on();
      const p = Math.floor(G.clock * 4) % 2;
      R('#0002', X + 2, Y + 13, 12, 2); R('#3a3d45', X + 2, Y + 12, 12, 2);
      R('#e5484d', X + 4, Y + 4, 2, 9); R('#e5484d', X + 5, Y + 8, 6, 2); R('#e5484d', X + 10, Y + 3, 2, 10);
      R('#2a2a34', X + 2, Y + 3, 5, 2); R('#2a2a34', X + 9, Y + 1, 5, 2);
      R('#6b7078', X + 6, Y + 9, 4, 3); R('#c7ccd6', X + 6 + p * 3, Y + 10 + p, 1, 1);
      break;
    }
    case 'ů': // hantle na stojaku
      on();
      R('#0002', X + 2, Y + 14, 12, 2); R('#5a5e66', X + 2, Y + 10, 12, 4); R('#6f747d', X + 2, Y + 10, 12, 1);
      for (const b of [3, 7]) { R('#2a2a34', X + 3, Y + b, 3, 3); R('#2a2a34', X + 10, Y + b, 3, 3); R('#8a8f99', X + 6, Y + b + 1, 4, 1); }
      break;
    case 'ň': { // duże łóżko wujka i cioci (2×2): dwie poduszki, granatowa kołdra
      on();
      const top = tile(x, y - 1) !== 'ň', l = tile(x - 1, y) !== 'ň';
      R('#8a5a2a', X, Y + (top ? 1 : 0), 16, top ? 15 : 14);
      if (top) { R('#a8703a', X, Y + 1, 16, 2); R('#ffffff', X + (l ? 3 : 1), Y + 4, 12, 6); }
      const by = top ? 11 : 0;
      R('#2f4f8f', l ? X + 1 : X, Y + by, 15, (top ? 16 : 12) - by); R('#4a6fb0', l ? X + 1 : X, Y + by, 15, 1);
      if (!top) R('#6b4226', X, Y + 13, 16, 3);
      break;
    }

    default:
      if (SHELVES[c]) { on(); shelf(cx, R, c, x, y, X, Y); break; }
      if (STOCK[c]) { on(); stockTile(cx, R, c, x, y, X, Y); break; }
      if (TOWELS[c]) { wallFace(); towelTile(R, c, X, Y); break; }
      R('#000', X, Y, 16, 16);
  }
}

// FASADA PRZEDSZKOLA nr 14 (jak na zdjęciu): limonkowe ściany, pomarańczowe filary (co czwarty kafelek),
// pary okien w białych ramach i gładka ściana między nimi. top = 1 – piętro (pomarańczowy pas na górze
// i biały pas między piętrami), top = 0 – parter (biały pas i cokół z szarego kamienia).
function schoolWall(cx, R, x, X, Y, top) {
  const k = x % 4, pil = k === 0, plain = k === 3;
  R(pil ? '#f2a43a' : '#bcd94c', X, Y, 16, 16);
  if (pil) R('#d98a22', X + 12, Y, 4, 16);
  else R('#a9c43e', X, Y + (top ? 3 : 0), 16, 1);
  const win = (b, h) => {
    R('#f4f4f0', X + 3, b, 10, h); R('#5f7f93', X + 4, b + 1, 8, h - 2);
    R('#f4f4f0', X + 8, b + 1, 1, h - 2); R('#f4f4f0', X + 4, b + 4, 8, 1);
    R('#9fc0d4', X + 5, b + 2, 2, 1); R('#7d9aab', X + 10, b + h - 3, 1, 1);
  };
  if (top) {
    if (!pil) R('#f2a43a', X, Y, 16, 3);
    if (!pil && !plain) win(Y + 4, 9);
    R('#f4f4f0', X, Y + 14, 16, 2);
  } else {
    if (!pil && !plain) win(Y + 1, 9);
    R('#f4f4f0', X, Y + 10, 16, 2);
    R('#8d939c', X, Y + 12, 16, 4); R('#6b7078', X + (x % 2 ? 3 : 9), Y + 13, 4, 1); R('#a8adb5', X + (x % 2 ? 10 : 1), Y + 14, 4, 1);
  }
}

// Kolorowe drzwiczki szafek w szatni i ich obrazki.
const LOCKERS = ['#ff9fc8', '#9fd8ff', '#b5f0a0', '#ffd27a', '#c9b8ff', '#ffb38a'];
// Drzwi do sal w przedszkolu: kolor i obrazek grupy (ITEM w js/sprites.js).
const DOOR_SIGN = { 'ì': ['#d6336c', 'raspberry'], 'í': ['#8bbf3a', 'firefly'], 'î': ['#4aa3f0', 'plush'] };

// Kolory pasków parawanów na plaży (drugi pasek zawsze biały).
const WINDBREAK = ['#e5484d', '#3b82f6', '#3fae5a', '#f2a541'];
// Napis LODY na szyldzie budki z lodami (litery 3×5 pikseli).
const LODY = [
  ['#..', '#..', '#..', '#..', '###'],
  ['###', '#.#', '#.#', '#.#', '###'],
  ['##.', '#.#', '#.#', '#.#', '##.'],
  ['#.#', '#.#', '.#.', '.#.', '.#.'],
];

// BUDKA Z LODAMI na molo: 48×32 px (3×2 kafelki), ox, oy – lewy górny róg.
// Na górze niebieski szyld LODY z rożkami po bokach (blink – mruga na złoto), niżej daszek
// w różowo-białe paski, a w okienku pani z lodami i pojemniki z lodami w ladzie.
function iceKiosk(cx, ox, oy, blink) {
  const R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(ox + a, oy + b, w, h); };
  R('#0002', 4, 29, 42, 3);                                     // cień
  R('#f6f1e6', 3, 12, 42, 18); R('#e0d8c6', 3, 28, 42, 2);      // ściany budki
  for (const a of [5, 42]) R('#e8e0cf', a, 13, 1, 15);          // deski po bokach okienka
  R('#5a4a5e', 9, 14, 30, 11); R('#2e2434', 10, 15, 28, 9);      // okienko
  // pani z lodami: brązowe włosy, buzia, biały fartuszek z różowym brzegiem
  R('#6b3f22', 21, 15, 7, 3); R('#6b3f22', 21, 17, 1, 3); R('#6b3f22', 27, 17, 1, 3);
  R('#f3cfb3', 22, 17, 5, 4); R('#2a1a2e', 23, 18, 1, 1); R('#2a1a2e', 25, 18, 1, 1); R('#d0506a', 24, 20, 1, 1);
  R('#ffffff', 21, 21, 7, 3); R('#ff7eb6', 21, 21, 7, 1);
  // pojemniki z lodami: truskawkowe, czekoladowe, waniliowe i miętowe
  ['#ff8fb8', '#7a4a2a', '#fff1c6', '#9ee0b0'].forEach((c, i) => {
    const a = i < 2 ? 12 + i * 4 : 30 + (i - 2) * 4;
    R(c, a, 21, 3, 3); R('#ffffff88', a, 21, 3, 1);
  });
  R('#b5793f', 7, 25, 34, 3); R('#d9995a', 7, 25, 34, 1);        // lada
  for (let i = 0; i < 12; i++) R(i % 2 ? '#ffffff' : '#ff6fa5', i * 4, 7, 4, 5); // daszek w paski
  for (let i = 0; i < 12; i++) R(i % 2 ? '#ffffff' : '#ff6fa5', i * 4 + 1, 12, 2, 1); // falbanka
  R('#d9497f', 0, 7, 48, 1);
  R(blink ? '#ffd23f' : '#ffffff', 11, 0, 26, 7); R('#3b82f6', 12, 1, 24, 5); // szyld
  let lx = 17;
  for (const g of LODY) {
    for (let r = 0; r < 5; r++) for (let i = 0; i < 3; i++) if (g[r][i] === '#') R('#ffffff', lx + i, 1 + r, 1, 1);
    lx += 4;
  }
  blit(cx, ITEM.ice, ox + 2, oy, IPAL); blit(cx, ITEM.ice, ox + 38, oy, IPAL); // rożki po bokach szyldu
}

// Regał z tabliczką (2 kafelki). Na tabliczce obrazek produktu, który tu pasuje.
// Pusty, dopóki Helenka nie odłoży towaru; potem pełny tego produktu, a na tabliczce ptaszek.
function shelf(cx, R, c, x, y, X, Y) {
  const sh = SHELVES[c], full = G.S.shelf[sh.item];
  const right = tile(x - 1, y) === c, ox = X - (right ? 16 : 0);
  R('#d5dae2', X, Y, 16, 15); R('#b9c0ca', X, Y + 1, 16, 1);
  R(right ? '#8a909b' : '#d5dae2', X + 15, Y, 1, 15); R(right ? '#d5dae2' : '#8a909b', X, Y, 1, 15);
  R('#6b7078', X, Y + 14, 16, 2);
  if (full) { blit(cx, ITEM[sh.item], X, Y + 6, IPAL); blit(cx, ITEM[sh.item], X + 8, Y + 6, IPAL); }
  // tabliczka nad regałem, wspólna dla obu kafelków (każdy rysuje swoją połowę)
  sign(cx, R, X, Y, ox, Y - 8, sh.item, sh.col);
  R('#5a606b', ox + 15, Y + 4, 2, 1);
  if (full) { // zielony ptaszek: gotowe!
    R('#3fae5a', ox + 22, Y - 2, 1, 2); R('#3fae5a', ox + 23, Y - 1, 1, 2); R('#3fae5a', ox + 24, Y - 3, 1, 2); R('#3fae5a', ox + 25, Y - 5, 1, 2);
  }
  cx.restore();
}

// Tabliczka z obrazkiem nad regałem, koszem albo lodówką (2 kafelki: ox = lewy kafelek).
// Każdy kafelek rysuje swoją połowę. Zostawia włączone przycinanie – wywołujący robi cx.restore().
function sign(cx, R, X, Y, ox, top, icon, col, edge = '#ffffff') {
  cx.save(); cx.beginPath(); cx.rect(X, top, 16, Y + 16 - top); cx.clip();
  R(edge, ox + 5, top, 22, 12); R(col, ox + 6, top + 1, 20, 10);
  R('#ffffff', ox + 11, top + 2, 10, 8);
  blit(cx, ITEM[icon], ox + 12, top + 2, IPAL);
}

// Ręcznik na wieszaku w ścianie łazienki. Znika z wieszaka, kiedy Helenka się nim wyciera.
function towelTile(R, c, X, Y) {
  const col = TOWELS[c].col;
  R('#8a8f99', X + 3, Y + 3, 10, 1); R('#5a606b', X + 7, Y + 2, 2, 2); // drążek wieszaka
  if (G.S.dry?.c === c) return;
  R(col, X + 4, Y + 4, 8, 11); R(shade(col, 0.82), X + 4, Y + 4, 2, 11); // ręcznik i fałda
  R(shade(col, 0.7), X + 4, Y + 11, 8, 1); R('#ffffff', X + 4, Y + 12, 8, 1); // paski
  R(shade(col, 0.82), X + 4, Y + 15, 8, 1);
}

// Wanna 2×1 (ox – lewy kafelek). Rysuje tylko pas od X szerokości w (kafelek rysuje swoją połowę).
// front – tylko woda z pianą i przedni brzeg: rysowane na Helence, kiedy siedzi w wannie.
export function tub(cx, ox, Y, X, w, front = false, t = 0) {
  const R = (col, a, b, ww, h) => { cx.fillStyle = col; cx.fillRect(a, b, ww, h); };
  cx.save(); cx.beginPath(); cx.rect(X, Y - 8, w, 24); cx.clip();
  if (!front) {
    R('#c7ccd6', ox + 1, Y + 1, 30, 15); R('#f4f6f8', ox + 1, Y + 1, 30, 13); // brzeg
    R('#8fd3ff', ox + 4, Y + 4, 25, 8); R('#c9ecff', ox + 6, Y + 5, 4, 1);    // woda
  } else {
    R('#8fd3ff', ox + 4, Y + 6, 25, 6);
    for (let i = 0; i < 9; i++) { // piana: bąbelki kołyszą się na wodzie
      const bx = ox + 4 + i * 3, by = Y + 5 + Math.round(Math.sin(t * 5 + i * 1.3));
      R('#ffffff', bx, by, 3, 2); R('#e3f4ff', bx + 1, by + 2, 1, 1);
    }
    R('#f4f6f8', ox + 1, Y + 12, 30, 2); R('#c7ccd6', ox + 1, Y + 14, 30, 2);
  }
  cx.restore();
}

function fridge(R, X, Y) {
  R('#f4f6f8', X, Y, 16, 14); R('#c7ccd6', X, Y + 13, 16, 3); R('#c7ccd6', X + 15, Y, 1, 14);
  R('#bfe6f5', X + 1, Y + 1, 14, 11); R('#ffffff', X + 1, Y + 6, 14, 1);
}

// Kosz z owocami albo lodówka z mlekiem (2 kafelki) z tabliczką na ścianie.
// Gdy towar jest na liście zakupów mamy, a Helenka go jeszcze nie ma, tabliczka mruga na złoto.
function stockTile(cx, R, c, x, y, X, Y) {
  const st = STOCK[c], right = tile(x - 1, y) === c, ox = X - (right ? 16 : 0);
  if (st.look === 'fridge') {
    fridge(R, X, Y);
    blit(cx, ITEM[st.icon], X, Y + 2, IPAL); blit(cx, ITEM[st.icon], X + 7, Y + 2, IPAL);
  } else {
    blit(cx, ITEM[st.icon], X, Y + 1, IPAL); blit(cx, ITEM[st.icon], X + 8, Y + 2, IPAL);
    R('#8b5a34', X, Y + 7, 16, 8); R('#b5793f', X, Y + 7, 16, 2); R('#8b5a34', X, Y + 11, 16, 1);
    R('#5a3a22', right ? X + 15 : X, Y + 7, 1, 8); R('#5a3a22', X, Y + 15, 16, 1);
  }
  const wanted = st.item && G.S.q.zakupy === 1 && !G.S.inv[st.item];
  sign(cx, R, X, Y, ox, Y - 14, st.icon, st.col, wanted && Math.floor(G.clock * 3) % 2 ? '#ffd23f' : '#ffffff');
  cx.restore();
}

// OPELEK z boku (32×16, przodem w prawo): srebrny 3-drzwiowy hatchback jak nasze auto –
// opadający dach, czarny słupek za drzwiami, trójkątna tylna szybka, długie drzwi i srebrne felgi.
// b – lakier (kolor z OPELEK.col), h – jaśniejszy, d – ciemniejszy, k – czarne listwy, g/G – szyby,
// t – opony, r – felgi, c – środek felgi, l – przednie światło, T – tylne światło, a – antena.
const CAR = [
  '.........a......................',
  '..........a.....................',
  '........hhhhhhhhhhh.............',
  '......hbkkkkkkkkkkkkb...........',
  '.....hbbkgggkkgggggggGkb........',
  '...hbbkgggggkkggggggggGkbb......',
  '.hbbkgggggggkkgggggggggGkdhhhh..',
  '.Tbbkkkkkkkkkkkkkkkkkkkkkbbbbll.',
  'TTbddbbbbbbbbdbkkkbbbbdbbbbbbbll',
  'dbbbbkkkkkbbbdbbbbbbbbdkkkkkbbbd',
  'dbbbktttttkbbdbbbbbbbbktttttkbbd',
  'kdddttrrrttdddddddddddttrrrttddk',
  'kdddtrrcrrtdddddddddddtrrcrrtddk',
  '.kkkttrrrttkkkkkkkkkkkttrrrttkk.',
  '.....ttttt.............ttttt....',
];
const CAR_WHEELS = [7, 25]; // środki kół (kolumna; wiersz 12)
const lighten = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  return 'rgb(' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v + (255 - v) * f)).join(',') + ')';
};

// (X, Y) – lewy górny róg. riders – głowy w oknach [tył, przód]: { h: włosy, s: skóra, beard: broda, gl: kolor okularów } albo null.
// spin – obrót kół (w czasie jazdy szprychy migają).
export function car(cx, X, Y, col, riders = [], spin = 0) {
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  R('#0003', X + 2, Y + 14, 28, 2);
  blit(cx, CAR, X, Y, {
    b: col, h: lighten(col, 0.45), d: shade(col, 0.72), k: '#26282d', g: '#6f8496', G: '#b4c7d6',
    t: '#1b1c20', r: '#e3e6ea', c: '#5a5e66', l: '#eef6ff', T: '#c42a2a', a: '#2a2a2a',
  });
  const [back, front] = riders;
  if (back) { R(back.h, X + 9, Y + 4, 3, 1); R(back.h, X + 8, Y + 5, 1, 2); R(back.s, X + 9, Y + 5, 3, 2); }
  if (front) {
    R(front.h, X + 17, Y + 4, 4, 1); R(front.h, X + 17, Y + 5, 1, 2); R(front.s, X + 18, Y + 5, 3, 2);
    if (front.beard) R(front.h, X + 19, Y + 6, 2, 1);
    if (front.gl) R(front.gl, X + 20, Y + 5, 1, 1);
  }
  for (const wx of CAR_WHEELS) { // szprychy felg: raz na skos, raz na krzyż
    const cells = spin % 2 ? [[0, -1], [0, 1], [-1, 0], [1, 0]] : [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [dx, dy] of cells) R('#9aa0a8', X + wx + dx, Y + 12 + dy, 1, 1);
  }
}

// DUŻY DOMEK DLA LALEK u babci Dorotki: 48×48 px (3×3 kafelki), ox, oy – lewy górny róg.
// Różowy dach z okrągłym okienkiem i kominem, a z przodu otwarte pokoiki lalek:
// na piętrze sypialnia i łazienka, na dole kuchnia i salon.
function dollhouse(cx, ox, oy) {
  const R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(ox + a, oy + b, w, h); };
  const skin = '#f3cfb3', wood = '#8b5a34';
  // lalka 3 px szerokości, (a, b) – czubek głowy; sit – siedzi (nie widać nóżek)
  const doll = (a, b, hair, dress, sit) => {
    R(hair, a, b, 3, 1); R(skin, a, b + 1, 3, 2); R(hair, a, b + 1, 1, 2);
    R(dress, a, b + 3, 3, sit ? 2 : 3);
    if (!sit) { R(skin, a, b + 6, 1, 1); R(skin, a + 2, b + 6, 1, 1); }
  };
  // pokoik 18×10 px z drewnianą podłogą
  const room = (a, b, col) => { R(col, a, b, 18, 10); R('#c98f55', a, b + 8, 18, 2); R('#b07a45', a, b + 8, 18, 1); };

  R('#0002', 3, 46, 42, 2); // cień
  R('#8e3f36', 31, 2, 7, 2); R('#b5574b', 32, 4, 5, 8); // komin
  for (let i = 0; i < 15; i++) { // dach w paski
    const w = 2 + Math.round(i * 1.45);
    R(i % 4 === 3 ? '#d4507c' : '#ef6f9a', 24 - w, 1 + i, w * 2, 1);
  }
  R('#fff7ec', 1, 15, 46, 2); // okap
  R('#fff7ec', 22, 6, 4, 1); R('#fff7ec', 21, 7, 6, 4); R('#fff7ec', 22, 11, 4, 1); // okrągłe okienko
  R('#ffe9a8', 22, 7, 4, 4); R('#fff', 22, 7, 1, 1);
  R('#fbf3e8', 3, 17, 42, 26); R('#e6d6c0', 3, 41, 42, 2); // ściany domku
  R('#a8754a', 2, 43, 44, 3); R('#c98f55', 2, 43, 44, 1); // podstawa

  // sypialnia: okno i kropki na tapecie, łóżko, lalka śpi pod kołdrą
  room(5, 19, '#d9c6f5');
  for (let i = 0; i < 4; i++) R('#c4aeea', 6 + i * 4, 20 + (i % 2) * 3, 1, 1);
  R('#8a6a4a', 7, 20, 7, 5); R('#9fd8ff', 8, 21, 5, 3); R('#8a6a4a', 10, 21, 1, 3);
  R(wood, 15, 21, 2, 6); R(wood, 17, 25, 5, 2);
  R('#fff', 17, 22, 2, 2); R('#e8c060', 17, 22, 1, 2); R(skin, 18, 22, 1, 2);
  R('#5aa0e8', 19, 22, 3, 3); R('#9fd0ff', 19, 22, 3, 1);
  // łazienka: kafelki, wanna z pianą i kaczuszką, lustro i umywalka
  room(25, 19, '#c4ecdf');
  R('#a9dcca', 25, 22, 18, 1); R('#a9dcca', 25, 25, 18, 1);
  for (let i = 0; i < 4; i++) R('#a9dcca', 28 + i * 4, 19, 1, 8);
  R('#fff', 27, 23, 10, 4); R('#7cc6f2', 28, 23, 8, 1); R('#fff', 29, 22, 2, 1); R('#fff', 32, 21, 1, 1);
  R('#ffd23f', 34, 22, 2, 1); R('#9aa0a8', 28, 27, 1, 1); R('#9aa0a8', 35, 27, 1, 1);
  R('#8a6a4a', 38, 20, 4, 4); R('#b8e4fa', 39, 21, 2, 2); R('#fff', 38, 24, 4, 1); R('#d8d8de', 39, 25, 2, 2);
  // kuchnia: kuchenka z garnkiem, lalka w zielonej sukience i stół z torcikiem
  room(5, 31, '#fff0a8');
  R('#e8e8ee', 6, 34, 5, 5); R('#2a2a34', 7, 34, 1, 1); R('#2a2a34', 9, 34, 1, 1); R('#9aa0a8', 7, 36, 3, 2);
  R('#e5484d', 7, 32, 3, 2);
  doll(12, 32, '#6b3f22', '#3fae5a');
  R('#b5793f', 15, 35, 7, 1); R(wood, 16, 36, 1, 3); R(wood, 20, 36, 1, 3);
  R('#ff9fb5', 17, 33, 3, 2); R('#e5484d', 18, 32, 1, 1);
  // salon: tapeta w paski, kanapa z dwiema lalkami i lampa
  room(25, 31, '#ffd3df');
  for (let i = 0; i < 6; i++) R('#ffc0d0', 26 + i * 3, 31, 1, 8);
  doll(30, 32, '#2e2024', '#e5484d', true); doll(34, 32, '#f2c45a', '#8a5cf0', true);
  R('#2f8f7d', 28, 35, 1, 4); R('#2f8f7d', 37, 35, 1, 4); R('#3fae9a', 29, 37, 8, 1); R('#2f8f7d', 28, 38, 10, 1);
  R('#3fae9a', 29, 35, 1, 2); R('#3fae9a', 33, 35, 1, 2); R('#3fae9a', 36, 35, 1, 2);
  R('#ffd23f', 39, 32, 3, 2); R('#6b4226', 40, 34, 1, 5);
}

// DOMEK Z PODUSZEK na dywanie (2×2 kafelki, ox, oy – lewy górny róg).
// n – ile poduszek już leży, need – ile trzeba; gotowy domek ma kocyk na dachu i wejście.
// peek – Helenka wygląda z domku: { hair, skin } albo null. t – zegar animacji.
export function fortPic(cx, ox, oy, n, need, t, peek) {
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  if (!n) { // puste miejsce: przerywana ramka (mruga na żółto, gdy Helenka niesie poduszki)
    cx.fillStyle = G.S.inv.pillow && Math.floor(t * 3) % 2 ? '#ffd23f' : '#ffffff88';
    for (let i = 2; i < 30; i += 4) { cx.fillRect(ox + i, oy + 3, 2, 1); cx.fillRect(ox + i, oy + 28, 2, 1); }
    for (let i = 3; i < 28; i += 4) { cx.fillRect(ox + 2, oy + i, 1, 2); cx.fillRect(ox + 29, oy + i, 1, 2); }
    return;
  }
  const done = n >= need;
  // poduszka: kolor, cień na dole i jasny brzeg
  const P = (col, a, b, w, h) => { R(shade(col, 0.78), a, b, w, h); R(col, a, b, w, h - 2); R('#ffffff66', a + 1, b + 1, w - 2, 1); };
  if (n >= 1) P('#ffd23f', ox + 5, oy + 6, 22, 10);  // tylna ściana – żółta poduszka
  if (done) { // ciemne wejście, a w nim może buzia Helenki
    R('#2a1a3a', ox + 10, oy + 14, 12, 16);
    if (peek) {
      const b = Math.round(Math.sin(t * 6));
      R(peek.hair, ox + 12, oy + 19 + b, 8, 4); R(peek.skin, ox + 13, oy + 22 + b, 6, 5);
      R('#2a1a2e', ox + 14, oy + 24 + b, 1, 1); R('#2a1a2e', ox + 17, oy + 24 + b, 1, 1); R('#c0506a', ox + 15, oy + 26 + b, 2, 1);
    }
  }
  if (n >= 2) P('#ff7eb6', ox + 1, oy + 10, 9, 20);  // lewa ściana – różowa
  if (n >= 3) P('#4aa3f0', ox + 22, oy + 10, 9, 20); // prawa ściana – niebieska
  if (done) { // fioletowy kocyk w gwiazdki na dachu
    R('#8a5cf0', ox, oy + 1, 32, 12); R('#a985f5', ox, oy + 1, 32, 2);
    for (let i = 0; i < 32; i += 4) R('#8a5cf0', ox + i, oy + 13, 2, 2);
    for (const [a, b] of [[4, 5], [12, 8], [20, 4], [27, 9]]) R('#ffd23f', ox + a, oy + b, 2, 2);
  }
}

// ---------- WIGILIA U WUJKA ERNESTA ----------

// Szyba w oknie domu wujka: w dzień odbija niebo, a wieczorem świeci ciepłym światłem z domu.
function xGlass(cx, a, b, w, h) {
  const ev = evening();
  cx.fillStyle = ev ? '#ffd98a' : '#a9d2ef'; cx.fillRect(a, b, w, h);
  cx.fillStyle = ev ? '#fff1c4' : '#d6ecfa'; cx.fillRect(a + 1, b + 1, Math.max(1, Math.floor(w / 3)), 2);
}

// Płomyk świeczki 2×2 w (X, Y) – migocze.
export function candle(cx, X, Y) {
  const f = Math.floor(G.clock * 7) % 3;
  cx.fillStyle = f === 2 ? '#ff9a3a' : '#ffd23f'; cx.fillRect(X, Y, 2, 2);
  cx.fillStyle = '#fff6c2'; cx.fillRect(X + (f % 2), Y + 1, 1, 1);
}

// Kolorowe lampki pod okapem dachu (kafelek w X, Y; x – numer kolumny, żeby kolory szły po kolei).
// glow – wieczorem rysujemy je jeszcze raz na wierzchu, z poświatą.
const LIGHTS = ['#ff4f4f', '#ffd23f', '#4aa3f0', '#7dff8a', '#ff7eb6'];
export function roofLights(cx, X, Y, x, t, glow) {
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  if (!glow) for (let i = 0; i < 16; i++) R('#1d1f24', X + i, Y + 13 + (i % 4 === 2 ? 1 : 0), 1, 1); // przewód
  for (let i = 0; i < 4; i++) {
    const k = x * 4 + i, col = LIGHTS[k % LIGHTS.length], on = (k + Math.floor(t * 2)) % 3 !== 0;
    if (glow && on) { cx.globalAlpha = 0.35; R(col, X + i * 4 - 1, Y + 12, 6, 6); cx.globalAlpha = 1; }
    R(on ? col : shade(col, 0.5), X + i * 4 + 1, Y + 14, 2, 2);
  }
}

// CHOINKA (2×2 kafelki, lewy górny róg w ox, oy; korona sięga wyżej, pod sufit).
// n – ile bombek już wisi (BAUBLE_AT), star – gwiazda na czubku, lit – łańcuch i migające lampki,
// gifts – prezenty pod choinką. lightsOnly – wieczorem rysujemy na wierzchu tylko to, co świeci.
const BAUBLE_COLS = ['#e5484d', '#4aa3f0', '#ffd23f', '#ff7eb6', '#8a5cf0'];
const BAUBLE_AT = [[12, -2], [19, 4], [9, 9], [22, 14], [14, 19], [6, 20], [24, 21], [17, 10]];
const LIGHT_AT = [[15, -6], [11, 0], [19, -1], [8, 6], [16, 6], [23, 8], [6, 15], [13, 13], [20, 11], [26, 18],
  [10, 21], [18, 22], [4, 22], [27, 22]];
export const TREE_STAR = [12, -18]; // gdzie siedzi gwiazda z czubka (od lewego górnego kafelka choinki)
export function xmasTree(cx, ox, oy, n, star, lit, gifts, t, lightsOnly) {
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  if (!lightsOnly) {
    R('#0002', ox + 3, oy + 29, 26, 3);
    R('#5a3a22', ox + 14, oy + 23, 4, 4);                                        // pień
    R('#b8323a', ox + 11, oy + 26, 10, 6); R('#e5484d', ox + 11, oy + 26, 10, 2); // donica
    for (const [top, h, w0, w1] of [[6, 18, 8, 30], [-2, 15, 6, 22], [-10, 12, 2, 14]]) { // trzy piętra gałęzi
      for (let r = 0; r < h; r++) {
        const w = Math.round(w0 + (w1 - w0) * r / (h - 1)), a = ox + 16 - Math.round(w / 2);
        R(r === h - 1 ? '#17532f' : '#2f8f4f', a, oy + top + r, w, 1);
        if (r < h - 1) R('#1f6b3f', ox + 16, oy + top + r, a + w - ox - 16, 1); // cień z prawej
      }
    }
    if (lit) // złoty łańcuch
      for (const [[a, b], [c, d]] of [[[11, 2], [24, 8]], [[8, 13], [27, 20]]])
        for (let i = 0; i <= c - a; i += 2) R('#ffd23f', ox + a + i, oy + b + Math.round(i * (d - b) / (c - a)), 1, 1);
    for (let i = 0; i < Math.min(n, BAUBLE_AT.length); i++) { // bombki
      const [a, b] = BAUBLE_AT[i];
      R('#d9b45a', ox + a + 1, oy + b - 1, 1, 1);
      R(BAUBLE_COLS[i % BAUBLE_COLS.length], ox + a, oy + b, 3, 3); R('#ffffff', ox + a, oy + b, 1, 1);
    }
    if (gifts) { // prezenty pod choinką
      const box = (a, b, w, h, c, rib) => {
        R(c, ox + a, oy + b, w, h); R(shade(c, 0.78), ox + a, oy + b + h - 1, w, 1);
        R(rib, ox + a + (w >> 1), oy + b, 1, h); R(rib, ox + a, oy + b + (h >> 1), w, 1); R(rib, ox + a + (w >> 1) - 1, oy + b - 1, 3, 1);
      };
      box(0, 25, 9, 7, '#e5484d', '#ffd23f'); box(23, 26, 9, 6, '#4aa3f0', '#ffffff'); box(7, 28, 6, 4, '#3fae5a', '#ff7eb6');
    }
  }
  if (lit)
    LIGHT_AT.forEach(([a, b], i) => {
      const col = LIGHTS[(i + Math.floor(t * 2)) % LIGHTS.length], on = (i + Math.floor(t * 3)) % 4 !== 0;
      if (lightsOnly && on) { cx.globalAlpha = 0.3; R(col, ox + a - 1, oy + b - 1, 4, 4); cx.globalAlpha = 1; }
      R(on ? col : shade(col, 0.55), ox + a, oy + b, 2, 2);
    });
  if (star) {
    const [a, b] = TREE_STAR;
    if (lightsOnly || lit) {
      const g = cx.createRadialGradient(ox + a + 4, oy + b + 3, 0, ox + a + 4, oy + b + 3, 10);
      g.addColorStop(0, 'rgba(255,230,120,' + (lightsOnly ? 0.6 : 0.35) + ')'); g.addColorStop(1, 'rgba(255,210,63,0)');
      cx.fillStyle = g; cx.fillRect(ox + a - 6, oy + b - 7, 20, 20);
    }
    blit(cx, ITEM.star, ox + a, oy + b, IPAL);
    if (lit && Math.floor(t * 3) % 4 === 0) R('#ffffff', ox + a + 3, oy + b + 1, 1, 1);
  }
}

// Wieczorem (po nakładce zmroku) rysujemy jeszcze raz to, co świeci: okna, lampki na dachu,
// szybkę w drzwiach, świeczkę na komodzie i ekran telewizora.
export function glowTile(cx, c, x, y, X, Y) {
  const R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(a, b, w, h); };
  const halo = (a, b, w, h) => { cx.globalAlpha = 0.25; R('#ffd98a', a - 2, b - 2, w + 4, h + 4); cx.globalAlpha = 1; };
  switch (c) {
    case 'É': halo(X + 4, Y + 2, 8, 9); xGlass(cx, X + 4, Y + 2, 8, 9); R('#2e3138', X + 7, Y + 2, 2, 9); break;
    case 'Õ': {
      const wx = tile(x + 1, y) === 'Õ' ? X + 10 : X - 6;
      halo(wx + 1, Y + 4, 10, 9); xGlass(cx, wx + 1, Y + 4, 10, 9); R('#2e3138', wx + 5, Y + 4, 2, 9);
      break;
    }
    case 'Ë': R('#ffd98a', X + 10, Y + 3, 1, 10); break;
    case 'Ò': if (tile(x, y + 1) === 'Ò' && x % 2 && y % 2 === 0) { halo(X + 5, Y + 7, 6, 6); xGlass(cx, X + 5, Y + 7, 6, 6); } break;
    case 'Ã': if (!XROOF.includes(tile(x, y + 1)) || XWALL.includes(tile(x, y + 1))) roofLights(cx, X, Y, x, G.clock, true); break;
    case 'ħ': cx.globalAlpha = 0.3; R('#ffd23f', X + 5, Y - 7, 6, 6); cx.globalAlpha = 1; candle(cx, X + 7, Y - 5); break;
    case 'ť': cx.globalAlpha = 0.5; R('#8fb3ff', X + 2, Y - 2, 12, 9); cx.globalAlpha = 1; break;
  }
}
