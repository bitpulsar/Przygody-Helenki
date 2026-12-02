// MAPY – każdy znak to jeden kafelek 16×16.
// Legenda:
//  Dom:   W ściana  . podłoga  r dywan  k blat kuchenny  t stół  s kanapa
//         b łóżko   P roślina  L skrzynia z zabawkami     D drzwi na podwórko
//  Dwór:  g trawa   F kwiatki (ozdoba)  T drzewo  H dom  d drzwi do domu
//         p ścieżka f płot  w woda  S piasek  B ławka  C skrzynia skarbów
// Wszystkie wiersze jednej mapy muszą mieć tę samą długość.

export const MAPS = {
  house: [
    'WWWWWWWWWWWWWWWW',
    'WkkkkWPssssPWbbW',
    'W....W......W..W',
    'W.tt.W..rr..W..W',
    'W.tt....rr.....W',
    'W....W..rr..W..W',
    'WW.WWWWW..WWWWWW',
    'W......W..W.P..W',
    'W.L....W..W....W',
    'W......W..W....W',
    'W..............W',
    'WWWWWWWWDDWWWWWW',
  ],
  out: [
    'TTTTTTTTTTTTTTTTTTTTTTTT',
    'TggFgggggggTgggggggggggT',
    'TgHHHHHHggggggFgggggTggT',
    'TgHHHHHHgggggggggggggggT',
    'TgHHHdHHgggFgggggggTgggT',
    'TggggpggggggggggggggggFT',
    'fffffpffffffffffffffffff',
    'pppppppppppppppppppppppp',
    'ffffffffffppffffffffffff',
    'TgggFgggggpggggggTgggggT',
    'TgSSSggggggpgggggggwwwgT',
    'TgSSSgggTgggpggggggwwwwT',
    'TgggggggggggBgggFggwwwgT',
    'TgFggTgggggggggggggggggT',
    'TggggggggggTggggggCggFgT',
    'TTTTTTTTTTTTTTTTTTTTTTTT',
  ],
};

// Kafelki, przez które nie da się przejść.
export const SOLID = 'WktsbLPHTfwBCc';

// Przejścia między mapami: wejście na kafelek `tile` na mapie `map`
// przenosi na mapę `to`, na pozycję (x, y), z twarzą w kierunku `dir`.
export const DOORS = [
  { map: 'house', tile: 'D', to: 'out',   x: 5, y: 5,  dir: 'down' },
  { map: 'out',   tile: 'd', to: 'house', x: 8, y: 10, dir: 'up' },
];

// Miejsce startu.
export const START = { map: 'house', x: 4, y: 8, dir: 'down' };
