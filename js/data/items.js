// PRZEDMIOTY do zebrania: [mapa, x, y, typ]
// Typy: star, flower, ball, key, cookie, shovel (grafika w js/sprites.js → ITEM)
export const ITEMS = [
  ['house', 4, 9, 'star'],
  ['house', 14, 2, 'star'],
  ['house', 11, 8, 'star'],
  ['house', 10, 5, 'star'],
  ['house', 3, 5, 'cookie'],
  ['house', 13, 5, 'key'],
  ['out', 12, 1, 'star'],
  ['out', 21, 3, 'star'],
  ['out', 3, 11, 'star'],
  ['out', 20, 9, 'star'],
  ['out', 8, 2, 'flower'],
  ['out', 16, 5, 'flower'],
  ['out', 14, 13, 'flower'],
  ['out', 22, 13, 'ball'],
  ['out', 4, 10, 'shovel'],
  ['plac', 4, 1, 'star'],
  ['plac', 14, 4, 'star'],
  ['plac', 3, 8, 'star'],
];

// POSTACIE: id musi pasować do obsługi w js/story.js
export const NPCS = [
  { map: 'house', x: 2, y: 2, id: 'mama' },
  { map: 'house', x: 8, y: 2, id: 'cat' },
  { map: 'out',   x: 6, y: 12, id: 'dog' },
  { map: 'plac',  x: 11, y: 8, id: 'zuzia' },
];

// Nazwy przedmiotów wyświetlane w plecaku i komunikatach.
export const NAMES = {
  flower: 'kwiatek',
  ball: 'piłeczka',
  key: 'złoty klucz',
  cookie: 'ciasteczko',
  telescope: 'teleskop',
  shovel: 'łopatka',
};

export const FLOWERS_NEEDED = 3;
// Gwiazdki dawane w nagrodę (Mruczek i Zuzia), nie leżące na mapie.
export const REWARD_STARS = 2;
export const TOTAL_STARS = ITEMS.filter(i => i[3] === 'star').length + REWARD_STARS;
