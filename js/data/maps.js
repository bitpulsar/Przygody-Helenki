// MAPY – każdy znak to jeden kafelek 16×16.
// Legenda:
//  Dom (według rysunku Helenki):
//         W ściana   M okno   G wieszak z plecakiem   O okrągłe lustro
//         podłogi: 1 łazienka  2 kuchnia  3 sypialnia  4 korytarz „do wychodzenia”
//                  5 piwnica różowa  6 piwnica szara  7 różowy chodnik
//         I fioletowe drzwi  J brązowo-pomarańczowe drzwi  D drzwi na podwórko
//         ^ schody na górę   v schody w dół
//         o sedes  u umywalka  k blat  c kuchenka  y kwiatek w doniczce  t stół  h krzesło
//         b łóżko  z poduszka ze śpiącym tatą  l szafka z lampką  e kapcie
//         m wycieraczka  n buty  N mikrofon  Y stolik z zamkiem z klocków  U pudło z misiem
//         (stare: . podłoga  r dywan  s kanapa  P roślina  L skrzynia z zabawkami)
//  Dwór:  g trawa   F kwiatki (ozdoba)  T drzewo  H dom  d drzwi do domu
//         p ścieżka f płot  w woda  S piasek  B ławka  C skrzynia skarbów
//  Plac:  E przejście na sąsiednią mapę
//         zabawki, w które można wejść (opis w js/data/rides.js):
//         Z zjeżdżalnia 2×3  X huśtawki 3×2  K karuzela 2×2  R bujak  V ważka
// Wszystkie wiersze jednej mapy muszą mieć tę samą długość.

export const MAPS = {
  // Piętro: łazienka | kuchnia
  pietro: [
    'WWWWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWMMWWW',
    'Wo1111u1W2222222kckykW',
    'W1111111W222222222222W',
    'W1111111W222222222222W',
    'W1111111I22htth222222W',
    'W1111111W222222222222W',
    'W1111111W222222222222W',
    'W1111111Wvv2222222222W',
    'WWWWWWWWWWWWWWWWWWWWWW',
  ],
  // Parter: sypialnia | korytarz „do wychodzenia”
  house: [
    'WWWWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWGWWWWWWW',
    'Wzbl333333W^^44444444W',
    'Wbb3333333W4444444444W',
    'Wbb3333333W4444444444W',
    'We33333333W4444444444W',
    'W333333333J777777777mD',
    'W333333333W444444444nW',
    'W3333333vvW4444444444W',
    'WWWWWWWWWWWWWWWWWWWWWW',
  ],
  // Piwnica: różowa | szara
  piwnica: [
    'WWWWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWOWWWWWWWW',
    'W555YY55^^W66666U6666W',
    'W5N5555555W6666666666W',
    'W555555555W6666666666W',
    'W55555555566666666666W',
    'W55555555566666666666W',
    'W555555555W6666666666W',
    'W555555555W6666666666W',
    'WWWWWWWWWWWWWWWWWWWWWW',
  ],
  out: [
    'TTTTTTTTTTTTTTTTTTTTTTTT',
    'TggFgggggggTgggggggggggT',
    'TgHHHHHHggggggFgggggTggT',
    'TgHHHHHHgggggggggggggggT',
    'TgHHHdHHgggFgggggggTgggT',
    'TggggpggggggggggggggggFT',
    'fffffpffffffffffffffffff',
    'pppppppppppppppppppppppE',
    'ffffffffffppffffffffffff',
    'TgggFgggggpggggggTgggggT',
    'TgSSSggggggpgggggggwwwgT',
    'TgSSSgggTgggpggggggwwwwT',
    'TgggggggggggBgggFggwwwgT',
    'TgFggTgggggggggggggggggT',
    'TggggggggggTggggggCggFgT',
    'TTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  // Plac zabaw: zjeżdżalnia, huśtawki, karuzela, bujak, ważka i piaskownica
  plac: [
    'TTTTTTTTTTTTTTTTTTTT',
    'TgZZggggXXXggggFgggT',
    'TgZZggggXXXgggVVgggT',
    'TgZZgggggggggggggggT',
    'TggggggggggggggggggT',
    'EppppppppppppggggggT',
    'TggggRggggggpggKKggT',
    'TgSSSSggggggpggKKggT',
    'TgSSSSggggggpgggggBT',
    'TgSSSSggggggpggggggT',
    'TggFggggggggpgggFggT',
    'TggggggTgggggggggggT',
    'TTTTTTTTTTTTTTTTTTTT',
  ],
};

// Kafelki, przez które nie da się przejść.
export const SOLID = 'WktsbLPHTfwBCcZXKMGOouyhzlNYURV';

// Rzeczy w domu, które coś „mówią”, gdy się w nie wejdzie: kafelek → tekst w dialogs.js
export const TOUCH = {
  z: 'tata', b: 'tata', o: 'toilet', u: 'sink', c: 'stove', y: 'flowerPot',
  G: 'backpack', l: 'lamp', O: 'mirror', N: 'mic', Y: 'castle', U: 'teddy',
};

// Przejścia między mapami: wejście na kafelek `tile` na mapie `map`
// przenosi na mapę `to`, na pozycję (x, y), z twarzą w kierunku `dir`.
export const DOORS = [
  { map: 'house',   tile: 'D', to: 'out',     x: 5,  y: 5, dir: 'down' },
  { map: 'out',     tile: 'd', to: 'house',   x: 20, y: 6, dir: 'left' },
  { map: 'house',   tile: '^', to: 'pietro',  x: 10, y: 7, dir: 'up' },
  { map: 'pietro',  tile: 'v', to: 'house',   x: 12, y: 3, dir: 'down' },
  { map: 'house',   tile: 'v', to: 'piwnica', x: 8,  y: 3, dir: 'down' },
  { map: 'piwnica', tile: '^', to: 'house',   x: 8,  y: 7, dir: 'up' },
  { map: 'out',     tile: 'E', to: 'plac',    x: 1,  y: 5, dir: 'right' },
  { map: 'plac',    tile: 'E', to: 'out',     x: 22, y: 7, dir: 'left' },
];

// Miejsce startu: sypialnia.
export const START = { map: 'house', x: 5, y: 5, dir: 'down' };
