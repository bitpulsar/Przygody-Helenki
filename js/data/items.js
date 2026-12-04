// PRZEDMIOTY do zebrania: [mapa, x, y, typ]
// Typy: star, flower, ball, key, cookie, shovel, milk, banana (grafika w js/sprites.js → ITEM)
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
  ['out', 3, 11, 'star'],
  ['out', 20, 9, 'star'],
  ['out', 8, 2, 'flower'],
  ['out', 16, 5, 'flower'],
  ['out', 14, 13, 'flower'],
  ['out', 4, 10, 'shovel'],
  ['plac', 4, 1, 'star'],
  ['plac', 18, 4, 'star'],
  ['plac', 3, 8, 'star'],
  ['aldi', 19, 7, 'star'],
  ['sklep', 17, 6, 'star'],
  ['sklep', 3, 3, 'milk'],
  ['sklep', 15, 3, 'banana'],
];

// POSTACIE: id musi pasować do obsługi w js/story.js
export const NPCS = [
  { map: 'pietro', x: 17, y: 3, id: 'mama' },
  { map: 'house',  x: 6, y: 3, id: 'cat' },
  { map: 'out',   x: 6, y: 12, id: 'dog' },
  { map: 'plac',  x: 11, y: 8, id: 'zuzia' },
  { map: 'sklep', x: 14, y: 9, id: 'kasjerka' },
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
};

export const FLOWERS_NEEDED = 3;
// Gwiazdki dawane w nagrodę, nie leżące na mapie:
// Gacek, Zuzia, Gargamel, wypróbowanie wszystkich zabawek na placu i zakupy dla mamy.
export const REWARD_STARS = 5;
export const TOTAL_STARS = ITEMS.filter(i => i[3] === 'star').length + REWARD_STARS;
