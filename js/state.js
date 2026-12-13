// Stan gry współdzielony przez wszystkie moduły.
import { MAPS, SOLID, START, SCHOOL, BEACH, XMAS, SKIP_XMAS } from './data/maps.js';
import { ITEMS, NPCS, KIDS, LIKE_MAX, CRAYON_NEED, PLUSH_NEED, SHELL_NEED } from './data/items.js';
import { OPT } from './sprites.js';
import { SAVE_KEY, DEFAULT_NAME } from './config.js';

function loadCfg() {
  const base = {
    name: DEFAULT_NAME, hair: OPT.hair[0], style: 'kucyki',
    skin: OPT.skin[0], eyes: OPT.eyes[0], out: OPT.out[0], gl: false,
  };
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (s) return { ...base, ...s };
  } catch (e) { /* brak dostępu do localStorage */ }
  return base;
}

export function saveCfg() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(G.cfg)); } catch (e) { /* ignoruj */ }
}

export const G = {
  S: null,            // stan rozgrywki (pozycja, plecak, zadania)
  cfg: loadCfg(),     // wygląd bohaterki
  dialog: null,
  needRelease: false, // po rozmowie trzeba puścić strzałkę
  flash: 0,           // przyciemnienie przy przejściu
  ended: false,
  started: false,
  clock: 0,
};

export function fresh() {
  G.S = {
    map: START.map, x: START.x, y: START.y, tx: START.x, ty: START.y,
    t: 0, moving: false, dir: START.dir, step: 0, stars: 0,
    inv: {
      flower: 0, ball: 0, key: 0, cookie: 0, shovel: 0, telescope: 0, banana: 0, milk: 0, coin: 0, bag: 0,
      bread: 0, cheese: 0, carrot: 0, juice: 0, lollipop: 0, coupon: 0, oreo: 0, lens: 0, skymap: 0, pillow: 0,
      crayon: 0, plush: 0, drawing: 0, shell: 0, amber: 0, beachball: 0, ice: 0,
      bauble: 0, hat: 0, scarf: 0, mittens: 0, snowball: 0,
    },
    // zakupy: 0 brak, 1 lista, 2 zapłacone, 3 oddane
    // mycie: 0 brak, 1 trzeba się wykąpać, 2 umyta, ale mokra, 3 wytarta, 4 pokazała się mamie
    // sprzedawczyni: 0 brak, 1 odkładanie towaru, 2 kupon w plecaku, 3 kupon wymieniony na Reoreo
    // tata: 0 śpi, 1 woła Helenkę do korytarza, 2 powiedział, żeby przed kąpielą zawiesiła plecak
    // babcia: 0 dzwoni telefon, 1 zaproszenie (jedź Opelkiem), 2 u babci (przywitaj się),
    //         3 domek z poduszek, 4 obiad, 5 wracamy Opelkiem, 6 po powrocie do domu
    // przedszkole: 0 jedź z tatą Opelkiem, 1 tata odprowadza pod drzwi, 2 w przedszkolu,
    //              3 mama czeka w szatni, 4 mama czeka przy Opelku, 5 po powrocie do domu
    // malinki (pani Joanna i pani Agnieszka): 0 brak, 1 kredki, 2 rysowanie, 3 rysunek w plecaku, 4 na tablicy
    // maluszki (babcia Dorotka w przedszkolu): 0 brak, 1 przytulanki dla maluszków, 2 wszystkie śpią
    // plaza (wycieczka nad morze): 0 jeszcze nie, 1 jedź Opelkiem nad morze, 2 nad morzem,
    //        3 po lodach – wracamy Opelkiem, 4 po powrocie do domu
    // muszelki, bursztyn (mama na plaży) i pilka (mała dziewczynka): 0 brak, 1 szukanie, 2 oddane (moneta)
    // lody: 0 nie kupione, 1 kupione – zanieś mamie i tacie, 2 zjedzone na ręczniku
    // wiktoria (Wigilia u wujka Ernesta, rano po obiedzie u babci): 0 jeszcze nie, 1 jedź Opelkiem,
    //          2 choinka, 3 bitwa na śnieżki w ogrodzie, 4 wigilijna kolacja, 5 wracamy Opelkiem,
    //          6 po powrocie do domu
    // choinka: 0 brak, 1 szukanie bombek, 2 ubrana (z gwiazdą na czubku)
    // sniezki: 0 brak, 1 bitwa trwa, 2 wszyscy trafieni
    q: {
      mama: 0, cat: 0, dog: 0, zuzia: 0, chest: 0, zakupy: 0, mycie: 0, sprzedawczyni: 0, tata: 0, babcia: 0,
      przedszkole: 0, malinki: 0, maluszki: 0, plaza: 0, muszelki: 0, bursztyn: 0, pilka: 0, lody: 0,
      wiktoria: 0, choinka: 0, sniezki: 0,
    },
    iceFor: {},        // komu Helenka dała już lody na plaży ('mama', 'tata' → true)
    picnic: null,      // mama rozkłada ręcznik i cała rodzina je lody na plaży (animacja)
    shelf: {},         // produkty odłożone na regały w Aldiku
    like: Object.fromEntries(Object.keys(KIDS).map(k => [k, 0])), // sympatia dzieci: 0 nieznane, 1–3
    hug: null,         // pani z Aldika trzyma Helenkę na rękach
    get: null,         // Helenka trzyma nad głową znalezioną gwiazdkę
    pack: false,       // plecak na plecach; bez niego Helenka nie wyjdzie z domu
    wear: null,        // Helenka właśnie zakłada plecak albo go odwiesza (off: true) – animacja
    dad: null,         // tata wyszedł z sypialni do korytarza i idzie do Helenki (albo wraca)
    bath: null,        // kąpiel w wannie albo pod prysznicem (animacja)
    dry: null,         // Helenka wyciera się ręcznikiem (animacja)
    wet: false,        // po kąpieli kapie z niej woda, dopóki się nie wytrze
    clean: false,      // wykąpana i wytarta (do wyjścia na dwór albo do rana); bez tego nie idzie spać
    brush: null,       // Helenka myje zęby przy umywalce (animacja)
    teeth: false,      // umyła zęby tej nocy; bez tego nie idzie spać
    night: false,      // noc: czas iść spać (po teleskopie albo po powrocie od babci)
    won: false,        // Helenka popatrzyła przez teleskop: sen w łóżeczku kończy grę
    sleep: null,       // Helenka zasypia w swoim łóżeczku (koniec gry albo nowy dzień)
    drive: null,       // Opelek właśnie jedzie (do babci albo do domu) – animacja
    fort: 0,           // ile poduszek leży już na dywanie u babci (domek z poduszek)
    inFort: null,      // Helenka siedzi w domku z poduszek (animacja)
    lunch: null,       // Helenka je obiad u babci (animacja)
    escort: null,      // tata odprowadza Helenkę spod Opelka pod drzwi przedszkola (i wraca do auta)
    draw: null,        // Helenka rysuje malinkę przy stoliku w przedszkolu (animacja)
    naps: {},          // leżaczki maluszków, które dostały przytulankę i śpią ("x,y" → true)
    items: ITEMS.map(([m, x, y, t]) => ({ m, x, y, t, got: false })),
    open: false,
    ride: null,        // zabawka, na której właśnie jest Helenka
    spin: 0,           // obrót karuzeli
    toys: {},          // wypróbowane zabawki na placu
    pet: null,         // Gargamel, kiedy już chodzi za Helenką
    // u wujka Ernesta
    tree: 0,           // ile bombek wisi już na choince
    lift: null,        // tata trzyma Helenkę w górze, a ona zakłada gwiazdę na czubek choinki (animacja)
    warmKit: false,    // Helenka ma już komplet ciepłych rzeczy (czapka, szalik, rękawiczki)
    warm: false,       // jest ciepło ubrana (na dworze u wujka); w domu zdejmuje ubrania
    dress: null,       // Helenka ubiera się ciepło przy drzwiach (animacja)
    hits: {},          // kogo Helenka trafiła już śnieżką (id postaci → true)
    throw: null,       // wymiana śnieżek z jedną z postaci (animacja)
    supper: null,      // wigilijna kolacja przy stole (animacja)
  };
  G.ended = false;
}

// Skrót do Wigilii (SKIP_XMAS w maps.js): adres gry z ?wigilia.
export const skipXmas = () => new URLSearchParams(globalThis.location?.search || '').has(SKIP_XMAS.param);
// Nowa gra: od początku albo – ze skrótem – od rana w dniu Wigilii.
export function newGame() {
  fresh();
  if (!skipXmas()) return;
  const S = G.S, K = SKIP_XMAS;
  Object.assign(S.q, K.done);
  for (const it of S.items) if (K.maps.includes(it.m)) { it.got = true; if (it.t === 'star') S.stars++; }
  S.stars += K.rewards;
}

export const map = () => MAPS[G.S.map];
export function tile(x, y) {
  const m = map();
  return y < 0 || y >= m.length || x < 0 || x >= m[0].length ? '#' : m[y][x];
}
// Gargamela nie ma już w parku, kiedy chodzi za Helenką.
// Postać z `school` jest widoczna tylko na tych etapach wyprawy do przedszkola, z `beach` – wycieczki nad morze,
// a z `xmas` – Wigilii u wujka Ernesta.
// Postać z `ride` znika, kiedy Opelek rusza (siedzi w aucie). Mama i tata na plaży siedzą na ręczniku,
// kiedy wszyscy jedzą lody (rysuje ich wtedy js/render.js).
export const npcHidden = n => (n.id === 'dog' && G.S.q.dog === 2)
  || (n.school && !n.school.includes(G.S.q.przedszkole))
  || (n.beach && !n.beach.includes(G.S.q.plaza))
  || (n.xmas && !n.xmas.includes(G.S.q.wiktoria))
  || (n.ride && !!G.S.drive)
  || (!!G.S.picnic && BEACH.seats.some(([id]) => id === n.id));
// Przedszkole: wszystkie kredki zebrane, wszystkie maluszki śpią.
export const allCrayons = () => G.S.inv.crayon >= CRAYON_NEED;
export const allNaps = () => Object.keys(G.S.naps).length >= PLUSH_NEED;
// Nad morzem: wszystkie muszelki zebrane; ile monet Helenka zarobiła na plaży
// (za muszelki i bursztyn od mamy i za piłkę od dziewczynki).
export const allShells = () => G.S.inv.shell >= SHELL_NEED;
export const beachCoins = () => ['muszelki', 'bursztyn', 'pilka'].filter(k => G.S.q[k] === 2).length;
// Opelek stoi na swoim miejscu. Pod przedszkolem tylko wtedy, gdy przywiózł Helenkę (zanim tata odjedzie)
// albo przyjechała nim mama.
export function carParked(m) {
  const S = G.S, p = S.q.przedszkole;
  return m !== SCHOOL.map || !!S.drive || !!S.escort || p === 1 || p === 3 || p === 4;
}
// Wigilijny wieczór u wujka Ernesta: od pierwszej gwiazdki na niebie robi się ciemno (ale to jeszcze nie noc
// – do łóżeczka idzie się dopiero po powrocie do domu).
export const evening = () => XMAS.maps.includes(G.S.map) && G.S.q.wiktoria >= 4 && G.S.q.wiktoria <= 5;
// W nocy mama nie daje zadań, z którymi trzeba wyjść z domu (kwiatki, zakupy).
export const mamaSleeps = () => G.S.q.mama === 0 || (G.S.q.mama === 2 && G.S.q.zakupy === 0);
// Przed snem Helenka musi być wykąpana i wytarta: po wyjściu na dwór, rano albo gdy kąpiel każe mama.
export const needBath = () => !G.S.clean || G.S.wet || G.S.q.mycie === 1;
// Wykrzyknik nad postacią: czeka na nią jakieś zadanie.
export function npcWaiting(n) {
  const S = G.S, q = S.q;
  if (n.id in KIDS) { // dziecko: jeszcze go nie znamy albo czeka na ciastko Reoreo
    const l = S.like[n.id];
    if (!l || (S.inv.oreo && l < LIKE_MAX)) return true;
  }
  if (n.id === 'babcia') return q.babcia === 2; // babcia czeka na przywitanie
  if (n.id === 'mama' && S.night && mamaSleeps()) return false;
  if (n.id === 'mama' && q.mama === 2)
    return q.zakupy === 0 || q.zakupy === 2 || (q.zakupy === 3 && (q.mycie === 0 || q.mycie === 3));
  if (n.id === 'kasjerka') return q.zakupy === 1 || S.inv.coupon > 0;
  // przedszkole
  if (n.id === 'joanna') return q.malinki === 0 || (q.malinki === 1 && allCrayons());
  if (n.id === 'agnieszka') return q.malinki === 3;
  if (n.id === 'babciaP') return q.maluszki === 0 || (q.maluszki === 1 && allNaps());
  if (n.id === 'mamaP') return q.przedszkole === 3;
  // nad morzem
  if (n.id === 'mamaPl') return q.muszelki === 0 || (q.muszelki === 1 && allShells())
    || (q.bursztyn === 1 && S.inv.amber > 0) || (q.lody === 1 && !S.iceFor.mama);
  if (n.id === 'tataPl') return q.lody === 1 && !S.iceFor.tata;
  if (n.id === 'dziewczynka') return q.pilka < 2;
  // u wujka Ernesta: Wiktoria zaprasza do ubierania choinki, ciocia mówi, gdzie są ciepłe rzeczy,
  // a w bitwie na śnieżki wykrzyknik mają ci, w których Helenka jeszcze nie trafiła
  const w = q.wiktoria;
  if (n.id === 'wiktoria') return (w === 2 && !q.choinka) || (w === 3 && !S.hits.wiktoria);
  if (n.id === 'ernest' || n.id === 'tataW') return w === 3 && !S.hits[n.id];
  if (n.id === 'daniela') return w === 3 && !S.warmKit;
  return n.id in q && q[n.id] < 2;
}
export const npcAt = (x, y) =>
  NPCS.find(n => n.map === G.S.map && n.x === x && n.y === y && !npcHidden(n));
export function walkable(x, y) {
  const c = tile(x, y);
  return c !== '#' && !SOLID.includes(c) && !npcAt(x, y);
}
