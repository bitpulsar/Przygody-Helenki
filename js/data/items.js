// PRZEDMIOTY do zebrania: [mapa, x, y, typ]
// Typy: star, flower, ball, key, cookie, shovel, milk, banana,
//       bread, cheese, carrot, juice, lollipop, pillow, crayon, plush,
//       shell, amber, beachball, bauble, hat, scarf, mittens (grafika w js/sprites.js → ITEM)
export const ITEMS = [
  ['pietro', 3, 6, 'star'],
  ['pietro', 19, 7, 'star'],
  ['pietro', 10, 4, 'cookie'],
  ['house', 17, 3, 'star'],
  ['house', 2, 6, 'key'],
  ['piwnica', 2, 7, 'star'],
  ['piwnica', 19, 7, 'star'],
  ['piwnica', 15, 6, 'ball'],
  ['out', 12, 1, 'star'],
  ['out', 21, 3, 'star'],
  ['out', 3, 15, 'star'],
  ['out', 20, 13, 'star'],
  ['out', 8, 2, 'flower'],
  ['out', 16, 5, 'flower'],
  ['out', 14, 17, 'flower'],
  ['out', 4, 14, 'shovel'],
  ['plac', 4, 1, 'star'],
  ['plac', 18, 4, 'star'],
  ['plac', 3, 8, 'star'],
  ['aldi', 19, 7, 'star'],
  ['sklep', 17, 6, 'star'],
  // banany i mleko nie leżą na podłodze: bierze się je z kosza i lodówki (STOCK niżej)
  // towar porozrzucany po sklepie (zadanie pani z Aldika)
  ['sklep', 1, 10, 'bread'],
  ['sklep', 6, 5, 'cheese'],
  ['sklep', 18, 3, 'carrot'],
  ['sklep', 10, 8, 'juice'],
  ['sklep', 16, 10, 'lollipop'],
  // u babci Dorotki: gwiazdki i poduszki na domek z poduszek (tyle, ile FORT_NEED)
  ['babcia', 18, 13, 'star'],
  ['babciaDom', 18, 4, 'star'],
  ['babciaDom', 11, 9, 'pillow'],
  ['babciaDom', 12, 3, 'pillow'],
  ['babciaDom', 21, 10, 'pillow'],
  ['babciaDom', 9, 13, 'pillow'],
  // przedszkole nr 14: gwiazdki, kredki dla pani Joanny (tyle, ile CRAYON_NEED)
  // i przytulanki maluszków babci Dorotki (tyle, ile PLUSH_NEED – i tyle leżaczków ù na piętrze)
  ['przedszkole', 22, 3, 'star'],
  ['przedszkoleParter', 1, 3, 'star'],
  ['przedszkolePietro', 5, 2, 'star'],
  ['przedszkoleParter', 16, 3, 'crayon'],
  ['przedszkolePietro', 2, 4, 'crayon'],
  ['przedszkolePietro', 16, 6, 'crayon'],
  ['przedszkolePietro', 14, 8, 'crayon'],
  ['przedszkole', 6, 6, 'plush'],
  ['przedszkole', 18, 4, 'plush'],
  ['przedszkoleParter', 1, 9, 'plush'],
  // nad morzem: gwiazdki w lesie i na płyciźnie, muszelki dla mamy (tyle, ile SHELL_NEED),
  // bursztyn na płyciźnie i piłka plażowa dziewczynki na samym końcu mola
  ['plazaParking', 21, 12, 'star'],
  ['plaza', 25, 11, 'star'],
  ['plaza', 9, 10, 'shell'],
  ['plaza', 17, 9, 'shell'],
  ['plaza', 24, 10, 'shell'],
  ['plaza', 6, 12, 'amber'],
  ['plaza', 15, 18, 'beachball'],
  // u wujka Ernesta: gwiazdki, bombki na choinkę (tyle, ile BAUBLE_NEED) w różnych pokojach
  // i zapasowe ciepłe rzeczy Wiktorii (CLOTHES niżej) – bez nich nie wychodzi się na mróz
  ['wujek', 21, 1, 'star'],
  ['wujekDom', 23, 12, 'star'],
  ['wujekPietro', 8, 6, 'star'],
  ['wujekDom', 8, 6, 'bauble'],
  ['wujekDom', 20, 4, 'bauble'],
  ['wujekDom', 13, 9, 'bauble'],
  ['wujekDom', 21, 13, 'bauble'],
  ['wujekPietro', 13, 5, 'bauble'],
  ['wujekDom', 15, 5, 'hat'],
  ['wujekPietro', 6, 3, 'scarf'],
  ['wujekDom', 21, 9, 'mittens'],
];

// POSTACIE: id musi pasować do obsługi w js/story.js
// school: [etapy] – postać jest widoczna tylko na tych etapach wyprawy do przedszkola (q.przedszkole).
// beach: [etapy] – tak samo dla wycieczki nad morze (q.plaza).
// ride: true – jedzie z Helenką Opelkiem: kiedy auto rusza, postaci już nie widać.
// xmas: [etapy] – tak samo dla Wigilii u wujka Ernesta (q.wiktoria). Ta sama osoba może mieć kilka wpisów:
// na każdym etapie stoi gdzie indziej. sit: true – siedzi na krześle przy stole.
export const NPCS = [
  { map: 'pietro', x: 17, y: 3, id: 'mama' },
  { map: 'house',  x: 6, y: 3, id: 'cat' },
  { map: 'out',   x: 6, y: 16, id: 'dog' },
  { map: 'plac',  x: 11, y: 8, id: 'zuzia' },
  { map: 'sklep', x: 14, y: 9, id: 'kasjerka' },
  { map: 'sklep', x: 17, y: 7, id: 'sprzedawczyni' },
  { map: 'out',   x: 13, y: 16, id: 'macius' },
  // u babci Dorotki: babcia, rudy kotek Wiciu, a mama i tata przyjechali razem z Helenką
  { map: 'babciaDom', x: 2, y: 3, id: 'babcia' },
  { map: 'babciaDom', x: 2, y: 11, id: 'wiciu' },
  { map: 'babciaDom', x: 7, y: 4, id: 'mamaB' },
  { map: 'babciaDom', x: 17, y: 10, id: 'tataB' },
  // przedszkole nr 14: pani dyrektor, panie z Malinek, dzieci, babcia Dorotka w pracy,
  // a po południu mama – najpierw w szatni, potem przy Opelku
  { map: 'przedszkoleParter', x: 5, y: 8, id: 'dyrektor' },
  { map: 'przedszkoleParter', x: 11, y: 3, id: 'mamaP', school: [3] },
  { map: 'przedszkole', x: 7, y: 16, id: 'mamaA', school: [4], ride: true },
  { map: 'przedszkolePietro', x: 8, y: 3, id: 'joanna' },
  { map: 'przedszkolePietro', x: 15, y: 5, id: 'agnieszka' },
  { map: 'przedszkolePietro', x: 13, y: 3, id: 'kolezanka' },
  { map: 'przedszkolePietro', x: 7, y: 5, id: 'kolega' },
  { map: 'przedszkolePietro', x: 4, y: 3, id: 'swietlik' },
  { map: 'przedszkolePietro', x: 23, y: 2, id: 'babciaP' },
  // nad morzem: mama i tata przy parawanie na plaży, a po lodach już przy Opelku na parkingu;
  // mała dziewczynka przy swoim zamku z piasku po drugiej stronie mola
  { map: 'plaza', x: 5, y: 7, id: 'mamaPl', beach: [2] },
  { map: 'plaza', x: 1, y: 8, id: 'tataPl', beach: [2] },
  { map: 'plaza', x: 21, y: 8, id: 'dziewczynka' },
  { map: 'plazaParking', x: 6, y: 2, id: 'mamaPa', beach: [3], ride: true },
  { map: 'plazaParking', x: 9, y: 2, id: 'tataPa', beach: [3], ride: true },
  // WIGILIA u wujka Ernesta. Przy choince: Wiktoria, wujek Ernest i tata (podniesie Helenkę do czubka);
  // w kuchni mama i ciocia Daniela gotują kolację.
  // (pod choinką zostaje wolny kafelek, z którego Helenka wiesza bombki)
  { map: 'wujekDom', x: 1, y: 4, id: 'wiktoria', xmas: [2] },
  { map: 'wujekDom', x: 1, y: 5, id: 'ernest', xmas: [2] },
  { map: 'wujekDom', x: 3, y: 2, id: 'tataW', xmas: [2] },
  { map: 'wujekDom', x: 3, y: 12, id: 'mamaW', xmas: [2, 3] },
  { map: 'wujekDom', x: 5, y: 12, id: 'daniela', xmas: [2, 3] },
  // bitwa na śnieżki w ogrodzie przed domem
  { map: 'wujek', x: 14, y: 7, id: 'wiktoria', xmas: [3] },
  { map: 'wujek', x: 20, y: 6, id: 'ernest', xmas: [3] },
  { map: 'wujek', x: 17, y: 5, id: 'tataW', xmas: [3] },
  // wigilijna kolacja: wszyscy siedzą przy stole, a wolne krzesło czeka na Helenkę (XMAS.seat w maps.js)
  { map: 'wujekDom', x: 3, y: 3, id: 'ernest', xmas: [4], sit: true },
  { map: 'wujekDom', x: 3, y: 5, id: 'daniela', xmas: [4], sit: true },
  { map: 'wujekDom', x: 6, y: 3, id: 'wiktoria', xmas: [4], sit: true },
  { map: 'wujekDom', x: 6, y: 4, id: 'tataW', xmas: [4], sit: true },
  { map: 'wujekDom', x: 6, y: 5, id: 'mamaW', xmas: [4], sit: true },
  // po kolacji mama i tata czekają przy Opelku, a gospodarze machają na pożegnanie przed domem
  { map: 'wujek', x: 10, y: 10, id: 'mamaW', xmas: [5], ride: true },
  { map: 'wujek', x: 13, y: 10, id: 'tataW', xmas: [5], ride: true },
  { map: 'wujek', x: 11, y: 5, id: 'daniela', xmas: [5] },
  { map: 'wujek', x: 12, y: 5, id: 'wiktoria', xmas: [5] },
  { map: 'wujek', x: 14, y: 5, id: 'ernest', xmas: [5] },
];

// Nazwy przedmiotów wyświetlane w plecaku i komunikatach.
export const NAMES = {
  flower: 'KWIATEK',
  ball: 'PIŁECZKA',
  key: 'ZŁOTY KLUCZ',
  cookie: 'CIASTECZKO',
  telescope: 'TELESKOP',
  shovel: 'ŁOPATKA',
  banana: 'BANANY',
  milk: 'MLEKO',
  coin: 'MONETA',
  bag: 'SIATKA Z ZAKUPAMI',
  bread: 'CHLEB',
  cheese: 'SER',
  carrot: 'MARCHEWKA',
  juice: 'SOK',
  lollipop: 'LIZAK',
  coupon: 'KUPON NA REOREO',
  oreo: 'CIASTKA REOREO',
  lens: 'SZKIEŁKO DO TELESKOPU',
  skymap: 'MAPA NIEBA',
  pillow: 'PODUSZKA',
  crayon: 'KREDKA',
  plush: 'PRZYTULANKA',
  drawing: 'RYSUNEK MALINKI',
  shell: 'MUSZELKA',
  amber: 'BURSZTYN',
  beachball: 'PIŁKA PLAŻOWA',
  ice: 'LODY',
  bauble: 'BOMBKA',
  hat: 'CZAPKA',
  scarf: 'SZALIK',
  mittens: 'RĘKAWICZKI',
  snowball: 'ŚNIEŻKA',
};

// KOSZE Z OWOCAMI I LODÓWKA Z MLEKIEM w sklepie Aldik: kafelek mapy → towar.
// Każdy to 2 kafelki obok siebie, a nad nimi wisi tabliczka z obrazkiem `icon`.
// item – co Helenka wkłada do plecaka, gdy wejdzie w kosz; można to wziąć tylko wtedy,
//        gdy mama dała listę zakupów. Bez `item` towar można tylko obejrzeć.
// look – wygląd: crate (kosz z owocami) albo fridge (lodówka).
export const STOCK = {
  '(': { name: 'JABŁKA',     icon: 'apple',  look: 'crate',  col: '#e5484d' },
  ')': { name: 'POMARAŃCZE', icon: 'orange', look: 'crate',  col: '#f28c28' },
  '[': { name: 'BANANY',     icon: 'banana', look: 'crate',  col: '#f2b632', item: 'banana' },
  ']': { name: 'GRUSZKI',    icon: 'pear',   look: 'crate',  col: '#3fae5a' },
  '~': { name: 'MLEKO',      icon: 'milk',   look: 'fridge', col: '#4aa3f0', item: 'milk' },
};

// RĘCZNIKI na wieszakach w łazience: kafelek mapy → kolor ręcznika i czyj jest.
// mine – ręcznik Helenki: tylko nim wyciera się po kąpieli.
// color – nazwa koloru w tekstach, col – kolor na rysunku, owner – czyj (dla ręczników innych osób).
export const TOWELS = {
  'ż': { color: 'ŻÓŁTY',     col: '#ffd23f', mine: true },
  'ń': { color: 'NIEBIESKI', col: '#4aa3f0', owner: 'MAMY ANI' },
  'ć': { color: 'CZERWONY',  col: '#e5484d', owner: 'TATY GRZESIA' },
  '}': { color: 'RÓŻOWY',    col: '#ff7eb6', owner: 'BABCI DOROTKI' }, // w łazience babci
};

// REGAŁY w sklepie Aldik (zadanie pani z Aldika): kafelek mapy → dział, produkt, który tam pasuje,
// i kolor tabliczki. Każdy regał to 2 kafelki obok siebie na mapie `sklep`.
export const SHELVES = {
  '%': { name: 'PIECZYWO', item: 'bread',    col: '#c9853f' },
  '$': { name: 'NABIAŁ',   item: 'cheese',   col: '#4aa3f0' },
  '&': { name: 'WARZYWA',  item: 'carrot',   col: '#3fae5a' },
  '@': { name: 'NAPOJE',   item: 'juice',    col: '#f2a541' },
  '*': { name: 'SŁODYCZE', item: 'lollipop', col: '#ff7eb6' },
};

// DZIECI: Helenka częstuje je ciastkami Reoreo. Sympatia ma 3 poziomy (♥, ♥♥, ♥♥♥):
// pierwszy po poznaniu, każde ciastko daje następny. Na najwyższym dziecko daje prezent
// potrzebny do teleskopu (bez wszystkich prezentów nie da się skończyć gry).
// Teksty: {id}Oreo (poczęstunek), {id}Gift (prezent), {id}Want (prośba), {id}Friend (po prezencie).
export const KIDS = {
  zuzia: { name: 'ZUZIA', gift: 'lens' },
  macius: { name: 'MACIUŚ', gift: 'skymap' },
};
export const LIKE_MAX = 3;
// W paczce jest tyle ciastek, ile trzeba, żeby zaprzyjaźnić się ze wszystkimi dziećmi.
export const OREO_PACK = Object.keys(KIDS).length * (LIKE_MAX - 1);

export const FLOWERS_NEEDED = 3;
// Ile poduszek trzeba ułożyć na dywanie u babci, żeby powstał domek z poduszek.
export const FORT_NEED = 4;
// Przedszkole: ile kredek trzeba znaleźć dla pani Joanny i ile przytulanek dla maluszków
// babci Dorotki – tyle, ile leży ich w ITEMS.
export const CRAYON_NEED = ITEMS.filter(i => i[3] === 'crayon').length;
export const PLUSH_NEED = ITEMS.filter(i => i[3] === 'plush').length;
// Nad morzem: ile muszelek mama chce dostać – tyle, ile leży ich w ITEMS.
export const SHELL_NEED = ITEMS.filter(i => i[3] === 'shell').length;
// Ile lodów Helenka kupuje w budce (dla siebie, mamy i taty – tyle, ile miejsc na ręczniku w BEACH.seats).
// Jedne lody kosztują jedną monetę, a monety dają: mama za muszelki, mama za bursztyn i dziewczynka za piłkę.
export const ICE_NEED = 3;
// U wujka Ernesta: ile bombek trzeba powiesić na choince – tyle, ile leży ich w ITEMS.
export const BAUBLE_NEED = ITEMS.filter(i => i[3] === 'bauble').length;
// Ciepłe rzeczy, bez których Helenka nie wyjdzie na mróz (każda leży gdzieś w domu wujka).
export const CLOTHES = ['hat', 'scarf', 'mittens'];
// Ile śnieżek Helenka może naraz trzymać w rękach.
export const SNOW_MAX = 3;
// Gwiazdki dawane w nagrodę, nie leżące na mapie:
// Gacek, Zuzia, Gargamel, wypróbowanie wszystkich zabawek na placu, zakupy dla mamy, wieczorna kąpiel,
// domek z poduszek, obiad u babci Dorotki, rysunek malinki w przedszkolu, uśpione maluszki,
// lody z mamą i tatą na plaży, ubrana choinka, bitwa na śnieżki i wigilijna kolacja u wujka Ernesta.
export const REWARD_STARS = 14;
export const TOTAL_STARS = ITEMS.filter(i => i[3] === 'star').length + REWARD_STARS;
