// ZABAWKI NA PLACU ZABAW – kafelek mapy → zabawa, w którą można „wejść”.
// id    – nazwa używana w kodzie (ruch rysuje js/rides.js, stelaż js/tiles.js)
// name  – napis pokazywany na ekranie
// key   – tekst w js/data/dialogs.js (pokazywany przy pierwszej zabawie)
// dur   – ile sekund trwa animacja
export const RIDES = {
  Z: { id: 'slide',  name: 'ZJEŻDŻALNIA', key: 'slide',  dur: 3.6 },
  X: { id: 'swing',  name: 'HUŚTAWKA',    key: 'swing',  dur: 4.4 },
  K: { id: 'merry',  name: 'KARUZELA',    key: 'merry',  dur: 4.4 },
  R: { id: 'rocker', name: 'BUJAK',       key: 'rocker', dur: 3.2 },
  V: { id: 'seesaw', name: 'WAŻKA',       key: 'seesaw', dur: 4.0 },
};

// Ile zabawek trzeba wypróbować, żeby dostać gwiazdkę.
export const TOYS = Object.keys(RIDES).length;
