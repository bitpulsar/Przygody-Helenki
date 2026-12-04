// Stan gry współdzielony przez wszystkie moduły.
import { MAPS, SOLID, START } from './data/maps.js';
import { ITEMS, NPCS } from './data/items.js';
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
    inv: { flower: 0, ball: 0, key: 0, cookie: 0, shovel: 0, telescope: 0, banana: 0, milk: 0, coin: 0, bag: 0 },
    q: { mama: 0, cat: 0, dog: 0, zuzia: 0, chest: 0, zakupy: 0 }, // zakupy: 0 brak, 1 lista, 2 zapłacone, 3 oddane
    items: ITEMS.map(([m, x, y, t]) => ({ m, x, y, t, got: false })),
    open: false,
    ride: null,        // zabawka, na której właśnie jest Helenka
    spin: 0,           // obrót karuzeli
    toys: {},          // wypróbowane zabawki na placu
    pet: null,         // Gargamel, kiedy już chodzi za Helenką
  };
  G.ended = false;
}

export const map = () => MAPS[G.S.map];
export function tile(x, y) {
  const m = map();
  return y < 0 || y >= m.length || x < 0 || x >= m[0].length ? '#' : m[y][x];
}
// Gargamela nie ma już w parku, kiedy chodzi za Helenką.
export const npcHidden = n => n.id === 'dog' && G.S.q.dog === 2;
// Wykrzyknik nad postacią: czeka na nią jakieś zadanie.
export function npcWaiting(n) {
  const q = G.S.q;
  if (n.id === 'mama' && q.mama === 2) return q.zakupy === 0 || q.zakupy === 2;
  if (n.id === 'kasjerka') return q.zakupy === 1;
  return n.id in q && q[n.id] < 2;
}
export const npcAt = (x, y) =>
  NPCS.find(n => n.map === G.S.map && n.x === x && n.y === y && !npcHidden(n));
export function walkable(x, y) {
  const c = tile(x, y);
  return c !== '#' && !SOLID.includes(c) && !npcAt(x, y);
}
