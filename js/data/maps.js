// MAPY – każdy znak to jeden kafelek 16×16.
// Legenda:
//  Dom (według rysunku Helenki):
//         W ściana   M okno   O okrągłe lustro
//         G wieszak z plecakiem (trzeba go założyć przed wyjściem, a przed kąpielą odwiesić)
//         podłogi: 1 łazienka  2 kuchnia  3 sypialnia  4 korytarz „do wychodzenia”
//                  5 piwnica różowa  6 piwnica szara  7 różowy chodnik
//         I fioletowe drzwi  J brązowo-pomarańczowe drzwi  D drzwi na podwórko
//         ^ schody na górę   v schody w dół
//         o sedes  u umywalka  ą wanna (2 kafelki)  ś prysznic
//         ręczniki na wieszakach w ścianie łazienki (opis w TOWELS w js/data/items.js):
//         ż żółty Helenki  ń niebieski mamy Ani  ć czerwony taty Grzesia
//         k blat  c kuchenka  y kwiatek w doniczce  t stół  h krzesło
//         b łóżko  z poduszka ze śpiącym tatą  ł łóżeczko Helenki (2 kafelki w pionie, tu zasypia na koniec gry)  l szafka z lampką  e kapcie
//         m wycieraczka  n buty  N mikrofon  Y stolik z zamkiem z klocków  U pudło z misiem
//         (stare: . podłoga  r dywan  s kanapa  P roślina  L skrzynia z zabawkami)
//  Dwór:  g trawa   F kwiatki (ozdoba)  T drzewo  H dom  d drzwi do domu
//         p ścieżka f płot  w woda  S piasek  B ławka  C skrzynia skarbów
//  Plac:  E przejście na sąsiednią mapę
//         zabawki, w które można wejść (opis w js/data/rides.js):
//         Z zjeżdżalnia 2×3  X huśtawki 3×2  K karuzela 2×2  R bujak  V ważka
//  Aldik (parking): A dach sklepu  | ściana z witryną  Q szyld ALDIK (5 kafelków)  a szklane drzwi
//         x asfalt  = puste miejsce parkingowe  j samochód  q wózki sklepowe
//  Sklep (w środku): 8 podłoga  0 lodówka  i półka  + kasa z taśmą
//         kosze i lodówka z tabliczkami (po 2 kafelki, opis w STOCK w js/data/items.js):
//         ( jabłka  ) pomarańcze  [ banany  ] gruszki  ~ lodówka z mlekiem
//         regały z tabliczkami (po 2 kafelki, opis w SHELVES w js/data/items.js):
//         % pieczywo  $ nabiał  & warzywa  @ napoje  * słodycze
// Wszystkie wiersze jednej mapy muszą mieć tę samą długość.

export const MAPS = {
  // Piętro: łazienka | kuchnia
  pietro: [
    'WWWWWWWWWWWWWWWWWWWWWW',
    'WWWżńćWWWWWWWWWWWMMWWW',
    'Wo1111uśW2222222kckykW',
    'W1111111W222222222222W',
    'W1111111W222222222222W',
    'W1111111I22htth222222W',
    'W1111111W222222222222W',
    'W1111111W222222222222W',
    'Wąą11111Wvv2222222222W',
    'WWWWWWWWWWWWWWWWWWWWWW',
  ],
  // Parter: sypialnia | korytarz „do wychodzenia”
  house: [
    'WWWWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWGWWWWWWW',
    'Wzbl33333łW^^44444444W',
    'Wbb333333łW4444444444W',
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
    'EppppppppppppppppppppppE',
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
  // Sklep Aldik z parkingiem – na lewo, na końcu ulicy od domu
  aldi: [
    'TTTTTTTTTTTTTTTTTTTTTT',
    'TgAAAAAAAAAAAAAAAAAAgT',
    'TgAAAAAAAAAAAAAAAAAAgT',
    'Tg|||||QQQQQ||||||||gT',
    'Tg|||||||a||||||||||gT',
    'TgxxxxxxxxxxxxxxqqxxgT',
    'Tg=j=j=xxxxx=j=j=xxxgT',
    'TgxxxxxxxxxxxxxxxxxxgT',
    'Tg==j=jxxxxxj===jxxxgT',
    'ffffffffffxxffffffffff',
    'TppppppppppppppppppppE',
    'ffffffffffffffffffffff',
    'TgggFgggTggggggFgggggT',
    'TTTTTTTTTTTTTTTTTTTTTT',
  ],
  // W sklepie: lodówki, owoce, półki, regały z tabliczkami i kasa z panią kasjerką
  sklep: [
    'WWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWWWW',
    'W00~~000088(())[[]]W',
    'W888888888888888888W',
    'W8iiii8iiii8iiii888W',
    'W8iiii8iiii8iiii888W',
    'W888888888888888888W',
    'W8%%8$$8&&8@@8**888W',
    'W888888888888888888W',
    'W88888888888++88888W',
    'W888888888888888888W',
    'WWWWWWWWWaWWWWWWWWWW',
  ],
};

// Kafelki, przez które nie da się przejść.
export const SOLID = 'WktsbLPHTfwBCcZXKMGOouyhzlNYURVAQ|jqi0+%$&@*()[]~ąśżńćł';

// Wanna i prysznic: wejście w nie to kąpiel (teksty bathDone / showerDone w dialogs.js).
export const WASH = { 'ą': 'bath', 'ś': 'shower' };

// Rzeczy w domu, które coś „mówią”, gdy się w nie wejdzie: kafelek → tekst w dialogs.js
export const TOUCH = {
  z: 'tata', b: 'tata', o: 'toilet', u: 'sink', c: 'stove', y: 'flowerPot',
  l: 'lamp', O: 'mirror', N: 'mic', Y: 'castle', U: 'teddy',
  q: 'carts', j: 'car', i: 'shelf', '0': 'fridge', '+': 'till',
};

// Przejścia między mapami: wejście na kafelek `tile` na mapie `map`
// przenosi na mapę `to`, na pozycję (x, y), z twarzą w kierunku `dir`.
// `at: [x, y]` – gdy na mapie jest kilka takich samych kafelków przejścia.
// `pack: true` – tędy wychodzi się tylko z plecakiem na plecach (bez niego mama przypomina z góry).
export const DOORS = [
  { map: 'house',   tile: 'D', to: 'out',     x: 5,  y: 5, dir: 'down', pack: true },
  { map: 'out',     tile: 'd', to: 'house',   x: 20, y: 6, dir: 'left' },
  { map: 'house',   tile: '^', to: 'pietro',  x: 10, y: 7, dir: 'up' },
  { map: 'pietro',  tile: 'v', to: 'house',   x: 12, y: 3, dir: 'down' },
  { map: 'house',   tile: 'v', to: 'piwnica', x: 8,  y: 3, dir: 'down' },
  { map: 'piwnica', tile: '^', to: 'house',   x: 8,  y: 7, dir: 'up' },
  { map: 'out',     tile: 'E', at: [23, 7], to: 'plac', x: 1,  y: 5, dir: 'right' },
  { map: 'plac',    tile: 'E', to: 'out',     x: 22, y: 7, dir: 'left' },
  { map: 'out',     tile: 'E', at: [0, 7],  to: 'aldi', x: 20, y: 10, dir: 'left' },
  { map: 'aldi',    tile: 'E', to: 'out',     x: 1,  y: 7, dir: 'right' },
  { map: 'aldi',    tile: 'a', to: 'sklep',   x: 9,  y: 10, dir: 'up' },
  { map: 'sklep',   tile: 'a', to: 'aldi',    x: 9,  y: 5, dir: 'down' },
];

// TATA wychodzi z sypialni przez drzwi `door` do korytarza (kolumny od `hall` w prawo),
// kiedy Helenka ma się wykąpać, a ma jeszcze plecak na plecach.
export const TATA = { map: 'house', door: [10, 6], hall: 11 };

// Miejsce startu: sypialnia.
export const START = { map: 'house', x: 5, y: 5, dir: 'down' };
