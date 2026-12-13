// GRAFIKA PIKSELOWA – szablony z literami, każda litera to kolor z palety.
// '.' = przezroczysty piksel.

// Bohaterka: głowa (8 wierszy) + tułów (5) + nogi (3) = 16×12 pikseli.
const HEAD = {
  down: ['...hhhhhh...', '..hhhhhhhh..', '.hhhhhhhhhh.', '.hhsssssshh.', '.hsessssesh.', '.hssssssssh.', '..spssssps..', '...ssssss...'],
  up:   ['...hhhhhh...', '..hhhhhhhh..', '.hhhhhhhhhh.', '.hhhhhhhhhh.', '.hhhhhhhhhh.', '.hhhhhhhhhh.', '..hhhhhhhh..', '...ssssss...'],
  side: ['...hhhhhh...', '..hhhhhhhh..', '.hhhhhhhhhh.', '.hhhhsssss..', '.hhhssssess.', '.hhhsssssss.', '..hhssspss..', '...ssssss...'],
};
const BODY = ['..oooooooo..', '.soooooooos.', '.soooooooos.', '..oddddddo..', '.oooooooooo.'];
const LEGS = [
  ['...ss..ss...', '...ss..ss...', '...kk..kk...'],
  ['..ss....ss..', '..s......s..', '..kk....kk..'],
];
// Dodatkowe piksele włosów dla fryzur: [wiersz, kolumna]
const HAIRX = {
  kucyki: {
    down: [[2,0],[3,0],[4,0],[5,0],[2,11],[3,11],[4,11],[5,11]],
    up:   [[2,0],[3,0],[4,0],[5,0],[2,11],[3,11],[4,11],[5,11]],
    side: [[3,0],[4,0],[5,0],[6,0]],
  },
  dlugie: {
    down: [[4,1],[5,1],[6,1],[7,1],[8,1],[4,10],[5,10],[6,10],[7,10],[8,10],[6,2],[7,2],[6,9],[7,9]],
    up:   [[7,2],[7,3],[7,4],[7,5],[7,6],[7,7],[7,8],[7,9],[8,3],[8,4],[8,5],[8,6],[8,7],[8,8],[9,4],[9,5],[9,6],[9,7]],
    side: [[6,1],[7,1],[7,2],[8,1],[8,2],[9,2],[6,0],[7,0]],
  },
  krotkie: { down: [], up: [], side: [] },
};

export function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  return 'rgb(' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v * f)).join(',') + ')';
}

// PLECAK Helenki – niebieski, z kieszonką i fioletową naszywką. Szablon pokazuje go od strony
// kieszonki: tak wisi na wieszaku w korytarzu i tak widać go na plecach Helenki, gdy idzie w górę.
// 'l' – jasna klapa, 'b' – plecak, 'r' – szelki i kieszonka, 'v' – naszywka.
export const PACK = [
  '.llllllll.',
  '.llllllll.',
  '.llllllll.',
  'rbbbbbbbbr',
  'rbbrrrrbbr',
  'rbbrvvrbbr',
  'rbbrrrrbbr',
  '.bbbbbbbb.',
];
export const PACK_PAL = { l: '#4aa3f0', b: '#2f6fd8', r: '#1f4fa8', v: '#6b4fc8' };
// Plecak założony: [wiersz, kolumna, kolor] w szablonie bohaterki. Włosy zostają na wierzchu.
const PACK_ON = {
  // od tyłu: cały plecak od karku w dół, szelki obejmują ręce
  up: PACK.flatMap((row, r) => [...row].map((ch, i) => [r + 7, i + 1, ch])).filter(p => p[2] !== '.'),
  // z boku: plecak odstaje z tyłu, przez ramię idzie szelka
  side: [
    [7, 1, 'l'], [8, 0, 'l'], [8, 1, 'l'], [8, 2, 'l'], [9, 0, 'l'], [9, 1, 'l'], [9, 2, 'l'],
    [10, 0, 'b'], [10, 1, 'b'], [10, 2, 'b'], [11, 0, 'b'], [11, 1, 'r'], [11, 2, 'b'],
    [12, 0, 'b'], [12, 1, 'r'], [12, 2, 'b'], [13, 1, 'b'], [13, 2, 'b'],
    [8, 4, 'r'], [9, 4, 'r'], [10, 4, 'r'],
  ],
  // z przodu: szelki na ramionach, a plecak wystaje zza ramion i spod rąk
  down: [
    [7, 1, 'l'], [7, 2, 'l'], [7, 9, 'l'], [7, 10, 'l'], [8, 1, 'l'], [8, 10, 'l'], [11, 1, 'b'], [11, 10, 'b'],
    [8, 3, 'r'], [9, 3, 'r'], [10, 3, 'r'], [8, 8, 'r'], [9, 8, 'r'], [10, 8, 'r'],
  ],
};

// CIEPŁE UBRANIA na śnieg (u wujka Ernesta): [wiersz, kolumna, kolor, od którego poziomu].
// 'x' – czapka, 'y' – biały pompon i brzeg czapki, 'z' – szalik, 'm' – rękawiczki.
// Poziom: 1 – sama czapka, 2 – czapka i szalik, 3 (albo warm: true) – wszystko.
const CAP = [
  [0, 3, 'x'], [0, 4, 'x'], [0, 5, 'y'], [0, 6, 'y'], [0, 7, 'x'], [0, 8, 'x'],
  ...[2, 3, 4, 5, 6, 7, 8, 9].map(i => [1, i, 'x']),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => [2, i, 'y']),
].map(p => [...p, 1]);
const SCARF = [2, 3, 4, 5, 6, 7, 8, 9].map(i => [8, i, 'z', 2]);
const MITTS = [[9, 1, 'm', 3], [10, 1, 'm', 3], [9, 10, 'm', 3], [10, 10, 'm', 3]];
const WARM_ON = {
  down: [...CAP, ...SCARF, [9, 3, 'z', 2], [10, 3, 'z', 2], ...MITTS],
  side: [...CAP, ...SCARF, [9, 3, 'z', 2], [10, 3, 'z', 2], ...MITTS],
  up:   [...CAP, ...SCARF, [9, 6, 'z', 2], [10, 6, 'z', 2], ...MITTS],
};
// Kolory ciepłych ubrań Helenki: czerwona czapka z białym pomponem, zielony szalik, niebieskie rękawiczki.
export const WARM_PAL = { x: '#e5484d', y: '#ffffff', z: '#3fae5a', m: '#4aa3f0' };
const warmLevel = c => (c.warm === true ? 3 : c.warm || 0);

// WZROST: c.tall – o ile pikseli postać jest wyższa od Helenki (ujemne: niższa). Najpierw zmienia się
// tułów (dłuższe albo krótsze rączki), od 2 pikseli także nogi. Szablon dostaje wtedy g.dy i blit rysuje go
// o tyle wyżej (albo niżej), więc stopy zawsze stoją w tym samym miejscu kafelka.
const TORSO_ROW = 10, LEG_ROW = 13;
const stature = t => { const torso = Math.sign(t) * Math.ceil(Math.abs(t) / 2); return [torso, t - torso]; };
function grow(g, torso, legs) {
  for (const [row, n] of [[LEG_ROW, legs], [TORSO_ROW, torso]]) { // najpierw nogi: są niżej w szablonie
    if (n > 0) g.splice(row, 0, ...Array.from({ length: n }, () => [...g[row]]));
    else if (n < 0) g.splice(row, -n);
  }
  g.dy = -(torso + legs);
  return g;
}

// pack = true: Helenka ma na plecach plecak. c.warm – ciepłe ubrania (WARM_ON), c.tall – wzrost.
export function person(dir, frame, c, pack) {
  const [torso, legs] = stature(c.tall || 0);
  return grow(figure(dir, frame, c, pack), torso, legs);
}
// Postać zwykłego wzrostu (jak Helenka): głowa, tułów i nogi, fryzura, okulary, broda, ubrania i plecak.
function figure(dir, frame, c, pack) {
  const key = dir === 'left' || dir === 'right' ? 'side' : dir;
  const g = [...HEAD[key], ...BODY, ...LEGS[frame]].map(r => r.split(''));
  for (const [r, cc] of HAIRX[c.style][key]) {
    if (r < g.length && (g[r][cc] === '.' || key === 'up' || (c.style === 'dlugie' && r >= 7))) g[r][cc] = 'h';
  }
  if (c.gl && key !== 'up') { // okulary; gl: 'okragle' – okrągłe oprawki dookoła oczu
    const cells = c.gl === 'okragle'
      ? (key === 'down' ? [[3,3],[4,2],[4,4],[5,3],[3,8],[4,7],[4,9],[5,8]] : [[3,8],[4,7],[4,9],[5,8],[4,4],[4,5],[4,6]])
      : (key === 'down' ? [[4,2],[4,4],[4,7],[4,9],[3,3],[3,8]] : [[4,6],[4,8],[3,7],[4,9]]);
    for (const [r, cc] of cells) g[r][cc] = 'g';
  }
  if (c.beard && key !== 'up') { // broda w kolorze włosów: na policzkach i pod brodą
    const cells = key === 'down' ? [[6,2],[6,3],[6,8],[6,9],[7,3],[7,4],[7,5],[7,6],[7,7],[7,8]]
      : [[6,6],[6,8],[6,9],[7,4],[7,5],[7,6],[7,7],[7,8]];
    for (const [r, cc] of cells) g[r][cc] = 'h';
  }
  const warm = warmLevel(c);
  if (warm) { // czapka przykrywa włosy, a szalik i rękawiczki nie zasłaniają długich włosów
    for (const [r, cc, ch, n] of WARM_ON[key]) if (n <= warm && (r < 3 || g[r][cc] !== 'h')) g[r][cc] = ch;
  }
  if (pack) for (const [r, cc, ch] of PACK_ON[key]) if (g[r][cc] !== 'h') g[r][cc] = ch;
  return g;
}

// Ręce w górze. Szablon ma z każdej strony 1 kolumnę i na górze 2 wiersze więcej:
// rysuj go o (-1, -2) od zwykłego miejsca.
// Ręce: [wiersz, kolumna, kolor] w powiększonym szablonie; 'o' – rękaw, 's' – skóra.
const CHEER_ARMS = [
  [10, 2, 'o'], [9, 1, 'o'], [8, 0, 's'], [7, 0, 's'], [6, 0, 's'], [5, 0, 's'], [4, 0, 's'], [3, 1, 's'], [2, 2, 's'],
  [10, 11, 'o'], [9, 12, 'o'], [8, 13, 's'], [7, 13, 's'], [6, 13, 's'], [5, 13, 's'], [4, 13, 's'], [3, 12, 's'], [2, 11, 's'],
];
function armsUp(base, mitts) {
  const g = base.map(r => ['.', ...r, '.']);
  g.unshift(Array(14).fill('.'), Array(14).fill('.'));
  for (const r of [11, 12]) { g[r][2] = '.'; g[r][11] = '.'; } // ręce nie wiszą już przy tułowiu
  for (const [r, cc, ch] of CHEER_ARMS) g[r][cc] = ch;
  if (mitts) for (const [r, cc] of [[2, 2], [3, 1], [2, 11], [3, 12]]) g[r][cc] = 'm'; // dłonie w rękawiczkach
  return g;
}
// Bohaterka podnosi znalezioną rzecz oburącz nad głowę (patrzy na nas).
export const personCheer = (c, pack) => armsUp(person('down', 0, c, pack), warmLevel(c) >= 3);
// Postać siedzi (patrzy na nas): nóżek nie widać, spod ubranka wystają tylko bose stópki.
// Szablon ma 14 wierszy zamiast 16 (wyższa albo niższa postać ma dłuższy albo krótszy tułów).
export const personSit = c => grow([...figure('down', 0, c).slice(0, 13), [...'..ss....ss..']], stature(c.tall || 0)[0], 0);
// Bohaterka sięga po coś wysoko (stoi tyłem, np. pod wieszakiem z plecakiem).
export const personReach = c => armsUp(person('up', 0, c));

export function personPal(c) {
  return { ...PACK_PAL, ...WARM_PAL, h: c.hair, s: c.skin, e: c.eyes || '#3a2418', p: '#f39ab0', o: c.out, d: shade(c.out, 0.72), k: '#4a2e3a', g: '#1b1b2b' };
}

// Rysuje szablon na kontekście canvas; flip = odbicie w poziomie. g.dy – przesunięcie w pionie
// (wysokie i niskie postacie, zob. grow).
export function blit(ctx, g, x, y, pal, flip) {
  y += g.dy || 0;
  for (let r = 0; r < g.length; r++) {
    const row = g[r];
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '.' || !pal[ch]) continue;
      ctx.fillStyle = pal[ch];
      ctx.fillRect(x + (flip ? row.length - 1 - i : i), y + r, 1, 1);
    }
  }
}

// Postacie poboczne
// Gacek – szary dachowiec w czarne cętki ('s' = cętka).
// Gargamel – brązowy wilczur ('k' = ciemna sierść na uszach, grzbiecie i pyszczku).
export const ANIM = {
  cat: ['..o.....o...', '..oo...oo...', '..osoooso...', '..oeoooeo...', '..ooopooo..o', '...ooooo...o', '..osooooo.o.', '..oooossooo.', '..osooooo...', '..o.o.o.o...'],
  dog: ['.kk....kk...', 'kkkkkkkkkk..', 'kbewbbewbk..', '.bbbbbbbbb..', '..bknnkb....', '...bkkb.....', '..bbbbbbbb.k', '..bbbbbbbbbk', '..bbbbbbbb..', '..k.k..k.k..'],
};
// Wiciu – rudy kotek babci Dorotki: ten sam kształt co Gacek, inne kolory ('s' = ciemniejsze paski).
ANIM.wiciu = ANIM.cat;
export const NPC_LOOK = {
  // mama: długie żółte włosy, czerwona sukienka
  mama: { cfg: { style: 'dlugie', gl: false }, pal: { h: '#f7d443', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#e5484d', d: '#b8323a', k: '#4a2e3a' } },
  cat:  { pal: { o: '#9aa0a8', s: '#2f2f36', e: '#f2e14c', p: '#ff9fb5' } },
  dog:  { pal: { b: '#a8753c', k: '#3a2a1e', e: '#2a1a2e', w: '#fff', n: '#1a1016' } },
  zuzia: { cfg: { style: 'kucyki', gl: false }, pal: { h: '#2e2024', s: '#e8b48e', e: '#2a1a2e', p: '#f39ab0', o: '#f2b632', d: '#c98a1a', k: '#4a2e3a' } },
  kasjerka: { cfg: { style: 'krotkie', gl: false }, pal: { h: '#b9772f', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#1f4fa8', d: '#16397a', k: '#2a2a3a' } },
  // ulubiona pani z Aldika: długie rude włosy, zielone oczy, piegi, granatowy strój z pomarańczowym paskiem
  sprzedawczyni: { cfg: { style: 'dlugie', gl: false }, pal: { h: '#d4471f', s: '#f8dcc6', e: '#2f8f4f', p: '#e08a5a', o: '#1f3f9a', d: '#f2a541', k: '#2a2a3a' } },
  // Maciuś z parku: krótkie jasne włosy, zielona bluza
  macius: { cfg: { style: 'krotkie', gl: false }, pal: { h: '#e8c060', s: '#f3cfb3', e: '#2f6fd8', p: '#f39ab0', o: '#3fae5a', d: '#2b8a45', k: '#3a3a5a' } },
  // tata Grześ: długie ciemnobrązowe włosy, broda, okrągłe okulary, niebieska piżama, kapcie.
  // Jest wyższy od Helenki (tall: 2) i trochę wyższy od wujka Ernesta. Tak samo we wszystkich strojach taty.
  tata: { cfg: { style: 'dlugie', gl: 'okragle', beard: true, tall: 2 }, pal: { h: '#4a2a16', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#3f7fd0', d: '#2a5aa0', k: '#4a2e3a', g: '#5b6070' } },
  // babcia Dorotka: krótkie siwe włosy, okulary, fioletowa sukienka (jak postacie na rysunku Helenki)
  babcia: { cfg: { style: 'krotkie', gl: true }, pal: { h: '#d8d2dc', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#8a5cf0', d: '#6b3fc8', k: '#4a2e3a', g: '#3a2a4a' } },
  // rudy kotek Wiciu
  wiciu: { pal: { o: '#f0923a', s: '#b8561c', e: '#3fae5a', p: '#ff9fb5' } },
};
// Mama i tata u babci wyglądają tak samo jak w domu.
NPC_LOOK.mamaB = NPC_LOOK.mama;
NPC_LOOK.tataB = NPC_LOOK.tata;

// PRZEDSZKOLE NR 14
// pani Joanna z Malinek: długie ciemne włosy (brunetka), malinowa bluzka
NPC_LOOK.joanna = { cfg: { style: 'dlugie', gl: false }, pal: { h: '#3a2418', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#d6336c', d: '#a8234f', k: '#3a2a3a' } };
// pani Agnieszka z Malinek: krótkie jasne włosy (blondynka), zielona bluzka
NPC_LOOK.agnieszka = { cfg: { style: 'krotkie', gl: false }, pal: { h: '#f2d27a', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#3fae5a', d: '#2b8a45', k: '#3a2a3a' } };
// pani dyrektor: granatowy żakiet, okulary
NPC_LOOK.dyrektor = { cfg: { style: 'krotkie', gl: true }, pal: { h: '#6b3f22', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#1f3f9a', d: '#16397a', k: '#2a2a3a', g: '#2a2a3a' } };
// dzieci z Malinek i ze Świetlików
NPC_LOOK.kolezanka = { cfg: { style: 'kucyki', gl: false }, pal: { h: '#2e2024', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#ff7eb6', d: '#d65a92', k: '#4a2e3a' } };
NPC_LOOK.kolega = { cfg: { style: 'krotkie', gl: false }, pal: { h: '#b9772f', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#3b82f6', d: '#2a5fae', k: '#3a3a5a' } };
NPC_LOOK.swietlik = { cfg: { style: 'kucyki', gl: false }, pal: { h: '#d4602a', s: '#f8dcc6', e: '#2a1a2e', p: '#f39ab0', o: '#c8d63a', d: '#98a628', k: '#4a2e3a' } };
// babcia Dorotka w pracy, mama, która odbiera Helenkę, i tata, który ją przywozi (w kurtce, nie w piżamie)
NPC_LOOK.babciaP = NPC_LOOK.babcia;
NPC_LOOK.mamaP = NPC_LOOK.mama;
NPC_LOOK.mamaA = NPC_LOOK.mama;
NPC_LOOK.tataP = { cfg: NPC_LOOK.tata.cfg, pal: { ...NPC_LOOK.tata.pal, o: '#3f6b4f', d: '#2c4f39' } };

// NAD MORZEM wszyscy chodzą boso ('k' – stopy w kolorze skóry).
// Mama w swojej czerwonej sukience, tata w turkusowej koszulce.
NPC_LOOK.mamaPl = { cfg: NPC_LOOK.mama.cfg, pal: { ...NPC_LOOK.mama.pal, k: NPC_LOOK.mama.pal.s } };
NPC_LOOK.tataPl = { cfg: NPC_LOOK.tata.cfg, pal: { ...NPC_LOOK.tata.pal, o: '#1fb6a8', d: '#178f84', k: NPC_LOOK.tata.pal.s } };
NPC_LOOK.mamaPa = NPC_LOOK.mamaPl;
NPC_LOOK.tataPa = NPC_LOOK.tataPl;
// mała dziewczynka: jasne kucyki, różowy strój kąpielowy z błękitnym paskiem
NPC_LOOK.dziewczynka = { cfg: { style: 'kucyki', gl: false }, pal: { h: '#f2d27a', s: '#f8dcc6', e: '#2f6fd8', p: '#f39ab0', o: '#ff7eb6', d: '#3fc0e0', k: '#f8dcc6' } };

// WIGILIA U WUJKA ERNESTA. Na dworze wszyscy mają czapki ('x'), szaliki ('z') i rękawiczki
// (WARM_PAL, a w pal można podać własne kolory).
// Wiktoria: 5 lat, jasne kucyki (blondynka), trochę niższa od Helenki, pomarańczowy sweter (tego koloru
// nie ma w kreatorze, więc nie pomyli się z Helenką), na dworze fioletowa czapka i malinowy szalik;
// wujek Ernest: krótkie czarne włosy, bez brody i okularów, trochę niższy od taty, zielony sweter;
// ciocia Daniela: brunetka z długimi włosami, niebieska sukienka.
NPC_LOOK.wiktoria = { cfg: { style: 'kucyki', gl: false, tall: -1 }, pal: { h: '#f2d27a', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#f28c28', d: '#c96a14', k: '#4a2e3a', x: '#8a5cf0', z: '#d6336c' } };
NPC_LOOK.ernest = { cfg: { style: 'krotkie', gl: false, tall: 1 }, pal: { h: '#1a181d', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#2f8f4f', d: '#1f6b3f', k: '#2a2a3a', x: '#1f3f9a', z: '#e5484d' } };
NPC_LOOK.daniela = { cfg: { style: 'dlugie', gl: false }, pal: { h: '#3d2417', s: '#f3cfb3', e: '#2a1a2e', p: '#f39ab0', o: '#3b82f6', d: '#2a5fae', k: '#4a2e3a', x: '#3fae5a', z: '#ff7eb6' } };
// Mama w czerwonej sukience, tata w zielonym swetrze (jak w przedszkolu).
NPC_LOOK.mamaW = { cfg: NPC_LOOK.mama.cfg, pal: { ...NPC_LOOK.mama.pal, x: '#ff7eb6', z: '#ffffff' } };
NPC_LOOK.tataW = { cfg: NPC_LOOK.tataP.cfg, pal: { ...NPC_LOOK.tataP.pal, x: '#f2b632', z: '#1f3f9a' } };

// Serduszko sympatii (nad dziećmi i przy przytulaniu)
export const HEART = ['.h.h.', 'hhhhh', '.hhh.', '..h..'];

// Przedmioty 8×8
export const ITEM = {
  star:      ['...yy...', '...yy...', 'yyyyyyyy', '.yyyyyy.', '..yyyy..', '.yy..yy.', 'yy....yy', '........'],
  flower:    ['..p..p..', '.ppyypp.', '..pyyp..', '..p..p..', '...g....', '..gg.g..', '...gg...', '...g....'],
  ball:      ['..rrrr..', '.rrwwrr.', 'rrwwrrrr', 'rrrrrrrr', 'wwwwwwww', 'rrrrrrrr', '.rrrrrr.', '..rrrr..'],
  key:       ['.yyy....', 'y...y...', 'y...y...', '.yyyyyyy', '......y.', '.....yy.', '......y.', '........'],
  cookie:    ['..bbbb..', '.bbcbbb.', 'bbbbbcbb', 'bcbbbbbb', 'bbbbcbbb', '.bbbbbb.', '..bbbb..', '........'],
  shovel:    ['......ll', '.....ll.', '....ll..', '...ll...', '.mm.....', 'mmmm....', 'mmm.....', '.m......'],
  telescope: ['......tt', '.....ttt', '....ttt.', '...ttt..', '..ttt...', '...l....', '..l.l...', '.l...l..'],
  banana:    ['......c.', '.....yo.', '....yyo.', '...yyyo.', '..yyyo..', 'yyyyo...', '.ooo....', '........'],
  milk:      ['..mm....', '.mwwm...', '.wwww...', '.mmmm...', '.mwwm...', '.mwwm...', '.mmmm...', '........'],
  coin:      ['..oooo..', '.oyyyyo.', 'oyyooyyo', 'oyoyyyyo', 'oyoyyyyo', 'oyyooyyo', '.oyyyyo.', '..oooo..'],
  bag:       ['..g..g..', '.g....g.', 'gggggggg', 'gyy.wmgg', 'gyyywmmg', 'g.yy.wmg', 'gggggggg', '.gggggg.'],
  // towar w Aldiku
  apple:     ['....c...', '...cg...', '.rrrrrr.', 'rrwrrrrr', 'rwrrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..'],
  orange:    ['...cg...', '..nnnn..', '.nnnnnn.', 'nnwnnnnn', 'nnnnnnnn', 'nnnnnnnn', '.nnnnnn.', '..nnnn..'],
  pear:      ['....c...', '...cg...', '...aa...', '..aaaa..', '.aawaaa.', 'aaaaaaaa', 'aaaaaaaa', '.aaaaaa.'],
  bread:     ['........', '..bbbb..', '.bcbcbb.', 'bbbbbbbb', 'bbbbbbbb', 'bbbbbbbb', '.cccccc.', '........'],
  cheese:    ['........', '......yy', '....yyyy', '..yyoyyy', 'yyyyyyoy', 'yoyyyyyy', 'yyyyoyyy', '........'],
  carrot:    ['....g.g.', '.....gg.', '....nnn.', '...nnnn.', '..nnnn..', '.nnn....', 'nn......', '........'],
  juice:     ['......g.', '.....g..', '.e..g.e.', '.ewwwwe.', '.ennnne.', '.ennnne.', '.ennnne.', '..eeee..'],
  lollipop:  ['..ppp...', '.pwppp..', '.ppwwp..', '.pwppp..', '..ppp...', '...l....', '...l....', '...l....'],
  // nagrody
  coupon:    ['........', 'yyyyyyyy', 'ykkkyrry', 'ykwkyyyy', 'ykkkyrry', 'yyyyyyyy', 'y.y.y.y.', '........'],
  oreo:      ['..kkkk..', '.kxkkxk.', '.kkkkkk.', '.wwwwww.', '.kkkkkk.', '.kxkkxk.', '..kkkk..', '........'],
  lens:      ['..tttt..', '.teeeet.', 'tewweeet', 'teweeeet', 'teeeeeet', 'teeeeeet', '.teeeet.', '..tttt..'],
  skymap:    ['wddddddw', 'wdyddddw', 'wddddydw', 'wdddyddw', 'wdyddddw', 'wddddydw', 'wdyddddw', 'wddddddw'],
  // u babci: poduszka na domek z poduszek
  pillow:    ['........', '.pppppp.', 'pwwppppp', 'pwpppppp', 'pppppppp', 'ppppppvp', '.pppppp.', '........'],
  // w przedszkolu: kredka, przytulanka (miś), rysunek malinki
  crayon:    ['.......k', '......rr', '.....rrw', '....rrw.', '...rrw..', '..rrr...', '.rrr....', '.rr.....'],
  plush:     ['.bb..bb.', '.bbbbbb.', 'bbkbbkbb', 'bbbccbbb', '.bbbbbb.', 'bbbbbbbb', 'b.bbbb.b', '.bb..bb.'],
  drawing:   ['wwwwwwww', 'wwwgwwww', 'wwgggwww', 'wrvrvrww', 'wvrvrvww', 'wrvrvrww', 'wwvrvwww', 'wwwwwwww'],
  // obrazki na drzwiach sal: malinka (Malinki) i świetlik (Świetliki)
  raspberry: ['....g...', '..gggg..', '.rvrvrv.', '.vrvrvr.', '.rvrvrv.', '..vrvr..', '...rv...', '........'],
  firefly:   ['........', '..e..e..', '.eekkee.', '..kkkk..', '..kkkk..', '..yyyy..', '...yy...', '........'],
  // nad morzem: muszelka, bursztyn, piłka plażowa i lody w waflu
  shell:     ['........', '.spspsp.', 'spspspsp', 'spspspsp', 'spspspsp', '.spspsp.', '..ssss..', '.ss..ss.'],
  amber:     ['...uu...', '..uuuu..', '.uwwuuu.', '.uwuuuu.', 'uuuuuuuo', 'uuuuuuoo', '.uuuuoo.', '..oooo..'],
  beachball: ['..rwym..', '.rrwymm.', 'rrrwyymm', 'rrwwyymm', 'rrwwyymm', 'rrrwyymm', '.rrwymm.', '..rwym..'],
  ice:       ['..pppp..', '.pwpppp.', '.pppppp.', '.bbbbbb.', '..bcbb..', '..bbcb..', '...bb...', '...b....'],
  // u wujka Ernesta: bombka, czapka z pomponem, szalik, rękawiczki i śnieżka
  bauble:    ['...oo...', '..oyyo..', '..rrrr..', '.rwrrrr.', 'rwwrrrrr', 'rrrrrrrr', '.rrrrrr.', '..rrrr..'],
  hat:       ['...ww...', '...ww...', '..rrrr..', '.rrrrrr.', '.rwrrrr.', 'rrrrrrrr', 'wwwwwwww', 'wwwwwwww'],
  scarf:     ['........', 'gggggggg', 'gaagaagg', 'gggggggg', '.....gg.', '.....ag.', '.....gg.', '.....g.g'],
  mittens:   ['.mmm.mmm', '.mmm.mmm', 'mmmmmmmm', 'mmmmmmmm', '.mmm.mmm', '.eee.eee', '.eee.eee', '........'],
  snowball:  ['........', '..wwww..', '.wwwwww.', '.wwwwwe.', '.wwwwee.', '.wweeee.', '..eeee..', '........'],
};
export const IPAL = {
  y: '#ffd23f', p: '#ff7eb6', g: '#3fae5a', r: '#e5484d', w: '#ffffff', b: '#d39a5a', c: '#6b3f1f', t: '#6b7cf0', l: '#8a6a4a', m: '#4aa3f0', o: '#c9961a',
  n: '#f28c28', k: '#2b2226', x: '#5a4a50', e: '#9fd8ff', d: '#1f3f9a', a: '#a8d64a', v: '#e05a9a',
  s: '#ffe1c4', u: '#f5a623', // muszelka (kremowa) i bursztyn
};

// Opcje w kreatorze postaci
export const OPT = {
  hair:  ['#f2c45a', '#b9772f', '#6b3f22', '#2e2024', '#d4602a'],
  style: [['kucyki', 'KUCYKI'], ['dlugie', 'DŁUGIE'], ['krotkie', 'KRÓTKIE']],
  skin:  ['#f8dcc6', '#eab792', '#c98d62', '#8d5a3c'],
  eyes:  ['#3a2418', '#2f6fd8', '#2f8f4f', '#8a6a2a', '#5f7b8c'],
  out:   ['#ff6fae', '#8a5cf0', '#1fb6a8', '#e5484d', '#f2b632', '#3b82f6'],
  gl:    [[false, 'BEZ'], [true, 'Z OKULARAMI']],
};
