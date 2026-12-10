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
//         ! stolik z telefonem (w korytarzu dzwoni babcia Dorotka)
//         (stara: . podłoga)
//  Dwór:  g trawa   F kwiatki (ozdoba)  T drzewo  H dom  d drzwi do domu
//         p ścieżka f płot  w woda  S piasek  B ławka  C skrzynia skarbów
//  Ulica: ę chodnik  - jezdnia (przez ulicę przechodzi się tylko po pasach)  : pasy
//         ó Opelek – nasze auto (2 kafelki obok siebie, opis w OPELEK niżej)
//  U babci Dorotki, z zewnątrz (według rysunku Helenki):
//         Ą pomarańczowa ściana domu  Ę niebieskie okno  Ó okno z łukiem  Ł niebieskie drzwi
//         Ś komin   " niebieskie kwiatki
//         domek Uli: Ż zielona ściana  Ź okno  Ń drzwi  Ć różowy dach
//  U babci Dorotki, w środku (według rysunku Helenki):
//         podłogi: 9 kuchnia  ; korytarz  , salon
//         r dywan  ź miejsce na domek z poduszek (2×2, na dywanie)  s kanapa  < telewizor
//         ? szafa z ubraniami  > zielone łóżko (2 kafelki w pionie)  { kurtka na wieszaku
//         } różowy ręcznik babci (TOWELS w js/data/items.js)  L skrzynia z zabawkami  P kwiatek
//         / duży domek dla lalek (3×3, rysuje go dollhouse() w js/tiles.js)
//         a także meble z domu: k c t h (kuchnia), o u ą ś (łazienka), l lampka, J drzwi,
//         D drzwi wyjściowe, m wycieraczka, n buty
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
//  Przedszkole nr 14 z zewnątrz (według zdjęć):
//         ü płaski dach  ö piętro z oknem  ä parter z oknem (pasy pomarańczowe i limonkowe)
//         é drzwi wejściowe pod daszkiem  ê filar z godłem  Ê filar z czerwoną tablicą
//         ß schodki przed wejściem  ø podjazd z czarną poręczą  ñ niski metalowy płot
//         å świerk; za budynkiem plac zabaw z zabawkami z placu (Z X R) i piaskownicą S
//  Przedszkole w środku (według rysunku):
//         podłogi: ô hol i szatnia  ò pokój pani dyrektor  à sala Malinek
//                  â sala Świetlików  á sala maluszków babci Dorotki
//         ë szafki w szatni  ï ławeczka  õ biurko pani dyrektor (2 kafelki)  œ kwiatek
//         Ü rysunki dzieci na ścianie  Ÿ tablica z rysunkami Malinek
//         ÿ stolik z krzesełkami (2 kafelki, tu Helenka rysuje malinkę)  ú półka z zabawkami
//         ù leżaczek z maluszkiem (dostaje przytulankę i zasypia)
//         drzwi do sal z obrazkiem grupy: ì Malinki  í Świetliki  î maluszki babci Dorotki
//         a także: ^ schody na piętro, v schody na parter, D drzwi wyjściowe, J drzwi, M okno
//  Nad morzem (parking, las, molo i plaża):
//         Ť sosna  ţ drogowskaz do mola  ş wydma z trawą (nie wolno na nią wchodzić)
//         ≡ deski mola  Ħ barierka mola  ŝ schodki z mola na plażę (zejście na plażę)
//         Ľ budka z lodami (3×2, rysuje ją iceKiosk() w js/tiles.js)
//         ŕ parawan w paski  ž zamek z piasku  ŵ płycizna (można brodzić)  Ŵ głębokie morze
//         a także: x = j parking (jak przy Aldiku), S piasek, p ścieżka, E przejście na sąsiednią mapę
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
    'Wzbl33333łW^^4444444!W',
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
  // Nasz dom, ulica z chodnikami (na górnym parkuje Opelek) i park po drugiej stronie ulicy
  out: [
    'TTTTTTTTTTTTTTTTTTTTTTTT',
    'TggFgggggggTgggggggggggT',
    'TgHHHHHHggggggFgggggTggT',
    'TgHHHHHHgggggggggggggggT',
    'TgHHHdHHgggFgggggggTgggT',
    'TggggpggggggggggggggggFT',
    'fffffpffffffffffffffffff',
    'EęęęęęęęęęęęęęęęęęęęęęęE',
    'ęęęęęęęóóęęęęęęęęęęęęęęę',
    '----------::------------',
    '----------::------------',
    'ęęęęęęęęęęęęęęęęęęęęęęęę',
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
  // Sklep Aldik z parkingiem – na lewo, na końcu ulicy od domu.
  // Pod parkingiem ta sama ulica co przed domem: dwa rzędy chodnika, jezdnia i chodnik.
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
    'ęęęęęęęęęęęęęęęęęęęęęE',
    'ęęęęęęęęęęęęęęęęęęęęęę',
    '----------------------',
    '----------------------',
    'ęęęęęęęęęęęęęęęęęęęęęę',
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
  // Dom babci Dorotki z zewnątrz: dwa kominy, niebieskie drzwi, obok zielony domek Uli.
  // Przed domem ulica z chodnikami; Opelek parkuje na górnym chodniku.
  babcia: [
    'TTTTTTTTTTTTTTTTTTTTTT',
    'TgggFggggŚgggFgggggggT',
    'TggggŚgggŚgggggggFgggT',
    'T""gĄĄĄĄĄĄĄĆĆĆĆĆĆggggT',
    'T""gĄĘĄĄĄĘĄŻŹŻŻŹŻggFgT',
    'Tg"gĄĄĄĄĄĄĄŻŻŻŻŻŻggggT',
    'T""gĄÓĄŁĄÓĄŻŻŻŻŃŻggggT',
    'TggggggpgggggggggggFgT',
    'ęęęęęęęęęęęęęęęęęęęęęę',
    'ęęęęęęęęóóęęęęęęęęęęęę',
    '----------------::----',
    '----------------::----',
    'ęęęęęęęęęęęęęęęęęęęęęę',
    'TgggFgggggTggggFgggggT',
    'TTTTTTTTTTTTTTTTTTTTTT',
  ],
  // Dom babci Dorotki w środku (według rysunku Helenki):
  // kuchnia | korytarz | łazienka, pod nimi sypialnia, a dookoła salon
  // z dywanem, dużym domkiem dla lalek i telewizorem.
  babciaDom: [
    'WWWWWWWWWWWWWWWWWWWWWWWW',
    'WWWMWWMWWWWWWWWWWWWW}WWW',
    'Wkckk9999W;;;;Wu1o1111śW',
    'W99htth99W;;;;W11111111W',
    'W999999999;;;;J11111111W',
    'W99999999W;;;;W111111ąąW',
    'WWWW99W{WWW;WWWWWWWWWWWW',
    'WP,,,,,,,W>3?l>W,,,<,,PW',
    'W,,,,,,,,W>333>W,,,,,,,W',
    'W,,,,,,,,W33333W,,,,,,,W',
    'W,,rrźźrrWWW3WWW,,sss,,W',
    'W,,rrźźrr,,,,///,,,,,,,W',
    'W,,rrrrrr,,,,///,,,,,,,W',
    'Dm,,,,,,,,,,,///,,,,,,,W',
    'Wn,,,,,,,,,,,,,,,L,,,,,W',
    'WWWWWWWWWWWWWWWWWWWWWWWW',
  ],
  // Przedszkole nr 14 z zewnątrz: kolorowy budynek z daszkiem nad wejściem, schodkami i podjazdem.
  // Za budynkiem plac zabaw. Wszystko dookoła otacza niski metalowy płot z furtką od ulicy.
  // Opelek parkuje na chodniku przed furtką.
  przedszkole: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TññññññññññññññññññññññññT',
    'TñgZZgggXXXggggggggggTggñT',
    'TñgZZgggXXXgggRggSSSggggñT',
    'TñgZZggggggggggggSSSgFggñT',
    'TñgggggggggFggggggggggBgñT',
    'TñgFggggggggggggggTgggggñT',
    'TñgggggggggggFggggggggggñT',
    'TñggggggggggggggggggggggñT',
    'TñggüüüüüüüüüüüüüüüüüüggñT',
    'TñggüüüüüüüüüüüüüüüüüüggñT',
    'TñggööööööööööööööööööggñT',
    'TñggäääääêéÊääääääääääggñT',
    'TñgggågggßßßøøøøøøggågggñT',
    'TñgåggggggpgggggFgggggggñT',
    'ññññññññññpñññññññññññññññ',
    'ęęęęęęęęęęęęęęęęęęęęęęęęęę',
    'ęęęęęęęęóóęęęęęęęęęęęęęęęę',
    '--------------------------',
    '--------------------------',
    'ęęęęęęęęęęęęęęęęęęęęęęęęęę',
    'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  // Przedszkole na parterze (według rysunku): na wprost wejścia szatnie, na lewo od nich schody
  // na piętro (naprzeciwko pokoju pani dyrektor), na prawo – drugie schody na piętro.
  przedszkoleParter: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WMWWMWWWWWWWWWWWWWWWWMWWMWW',
    'Wô^^ôWëëëWëëëWëëëWëëëWô^^ôW',
    'WôôôôWôôôWôôôWôôôWôôôWôôôôW',
    'WôôôôWôïôÜôïôWôïôÜôïôWôôôôW',
    'WôôôôôôôôôôôôôôôôôôôôôôôôôW',
    'WôôôôôôôôôôôôôôôôôôôôôôôôôW',
    'WWWJWWWôôôôôôôôôôôôôôôôôôôW',
    'WœòòòòWôôôôôôôôôôôôôôôôôôôW',
    'WòòòõõWôôôôôôôôôôôôôôôôôôœW',
    'WWWWWWWWWWWDWWWWWWWWWWWWWWW',
  ],
  // Przedszkole na piętrze: po lewych schodach na lewo Świetliki, na prawo Malinki.
  // Po prawych schodach w głąb holu – sala maluszków, w której pracuje babcia Dorotka.
  przedszkolePietro: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WWMWMWWWMWWŸWWMWÜWWMWWMWMWW',
    'WúúâââWààààààààúúWôôWááááúW',
    'WâââââWààààààààààWôôîáááááW',
    'WâââââWààÿÿààÿÿààWôôWáùáùáW',
    'WâââââWààààààààààWôôWáááááW',
    'WâââââWààààààààààWôôWááùááW',
    'WWWíWWWWWìWWWÜWWWWôôWWWÜWWW',
    'WôôôôôôôôôôôôôôôôôôôôôôôôôW',
    'WôôôôvvôôôôôôôôôôôôôôôvvôôW',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWW',
  ],
  // NAD MORZEM: parking w lesie. Przez parking biegnie droga (tędy przyjeżdża i odjeżdża Opelek).
  // Przy drogowskazie zaczyna się ścieżka przez sosnowy las, która prowadzi na molo.
  plazaParking: [
    'ŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤŤ',
    'ŤgFŤggggŤgggŤggggŤgFgŤgŤ',
    'Ť=j=j==óó=j=j==j=ŤŤggŤgŤ',
    'xxxxxxxxxxxxxxxxxxxxxxxx',
    'Ť==j=j==j=j=ţpggŤgŤggFŤŤ',
    'ŤŤŤŤŤŤŤŤŤŤŤŤŤpŤŤgŤggŤgŤŤ',
    'ŤgFgŤggŤgŤgggpgŤggggŤgŤŤ',
    'ŤgŤggggŤggŤgppgTgŤgggŤgŤ',
    'ŤggŤgTgggŤggpggŤgggTggŤŤ',
    'ŤŤggggŤgggggpgŤgggŤggFgŤ',
    'ŤgggŤggŤFggppggggŤgggŤgŤ',
    'ŤgŤgggggŤggpgŤggŤggggŤŤŤ',
    'ŤggFgŤgggggpggggŤgŤgggŤŤ',
    'ŤŤgggŤggŤggpgŤggggŤgFgŤŤ',
    'ŤŤŤŤŤŤŤŤŤŤŤEŤŤŤŤŤŤŤŤŤŤŤŤ',
  ],
  // NAD MORZEM: ścieżka z lasu wychodzi między wydmami na molo. Przy lewym zejściu na plażę
  // stoi budka z lodami. Molo biegnie nad plażą i płycizną daleko w morze.
  // Plażę po obu stronach mola łączą tylko schodki z mola (pod barierką nie da się przejść).
  plaza: [
    'ŤŤŤŤŤŤŤŤŤŤŤŤEŤŤŤŤŤŤŤŤŤŤŤŤŤ',
    'ŤŤşşŤşşşşşşŤpşşşŤşşşşşŤŤŤŤ',
    'şşşşşĽĽĽşşşşpşşşşşşşşşşşşş',
    'şşş≡≡ĽĽĽ≡≡≡≡≡≡≡≡≡≡≡≡≡≡şşşş',
    'şşş≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡şşşş',
    'şşşĦĦĦĦĦŝĦĦĦ≡≡ĦĦĦŝĦĦĦĦşşşş',
    'SŕŕŕŕŕSSSSSĦ≡≡ĦSSSSŕŕŕŕSSS',
    'SSSSSSSSSSSĦ≡≡ĦSSSSSSSSSSS',
    'SSSSSSSSSSSĦ≡≡ĦSSSSSSSžSSS',
    'SSSSSSSSSSSĦ≡≡ĦSSSSSSSSSSS',
    'SSSSSSSSSSSĦ≡≡ĦSSSSSSSSSSS',
    'ŵŵŵŵŵŵŵŵŵŵŵĦ≡≡Ħŵŵŵŵŵŵŵŵŵŵŵ',
    'ŵŵŵŵŵŵŵŵŵŵŵĦ≡≡Ħŵŵŵŵŵŵŵŵŵŵŵ',
    'ŵŵŵŵŵŵŵŵŵŵŵĦ≡≡Ħŵŵŵŵŵŵŵŵŵŵŵ',
    'ŴŴŴŴŴŴŴŴŴŴŴĦ≡≡ĦŴŴŴŴŴŴŴŴŴŴŴ',
    'ŴŴŴŴŴŴŴŴŴŴŴĦ≡≡ĦŴŴŴŴŴŴŴŴŴŴŴ',
    'ŴŴŴŴŴŴŴŴŴĦĦĦ≡≡ĦĦĦŴŴŴŴŴŴŴŴŴ',
    'ŴŴŴŴŴŴŴŴŴĦ≡≡≡≡≡≡ĦŴŴŴŴŴŴŴŴŴ',
    'ŴŴŴŴŴŴŴŴŴĦ≡≡≡≡≡≡ĦŴŴŴŴŴŴŴŴŴ',
    'ŴŴŴŴŴŴŴŴŴĦĦĦĦĦĦĦĦŴŴŴŴŴŴŴŴŴ',
    'ŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴŴ',
  ],
};

// Kafelki, przez które nie da się przejść.
export const SOLID = 'WktsbLPHTfwBCcZXKMGOouyhzlNYURVAQ|jqi0+%$&@*()[]~ąśżńćł-ó!ĄĘÓŚŻŹŃĆ"ź<?>{}/'
  + 'üöäêÊøñåëïõœÜŸÿùú' // przedszkole
  + 'ŤţşĦĽŕžŴ';         // nad morzem

// Kafelki, na które nie wolno wejść: zamiast tego na chwilę pojawia się ostrzeżenie (TOAST w dialogs.js).
export const WARN = { '-': 'road', 'Ŵ': 'sea', 'ş': 'dune' };

// Wanna i prysznic: wejście w nie to kąpiel (teksty bathDone / showerDone w dialogs.js).
// Kąpać się można tylko na mapie WASH_MAP (łazienka Helenki); u babci jest tekst bathAway.
export const WASH = { 'ą': 'bath', 'ś': 'shower' };
export const WASH_MAP = 'pietro';
// Umywalka: w nocy, przed snem, Helenka myje przy niej zęby (tylko na mapie WASH_MAP, tam stoi
// jej szczoteczka). W dzień myje przy umywalce rączki (tekst sink).
export const SINK = 'u';

// Rzeczy w domu, które coś „mówią”, gdy się w nie wejdzie: kafelek → tekst w dialogs.js
export const TOUCH = {
  z: 'tata', b: 'tata', o: 'toilet', u: 'sink', c: 'stove', y: 'flowerPot',
  l: 'lamp', O: 'mirror', N: 'mic', Y: 'castle', U: 'teddy',
  q: 'carts', j: 'car', i: 'shelf', '0': 'fridge', '+': 'till',
  // u babci Dorotki
  '"': 'blueFlowers', 'Ń': 'ulaDoor', s: 'sofa', '<': 'tv', '?': 'wardrobe', '>': 'babciaBed',
  '{': 'jacket', L: 'toybox', P: 'plant', '/': 'dollhouse',
  // przedszkole nr 14 (stolik ÿ i leżaczek ù obsługuje js/story.js: paint i nap)
  'ü': 'school', 'ö': 'school', 'ä': 'school', 'ê': 'emblem', 'Ê': 'schoolSign', 'ø': 'ramp',
  'ñ': 'schoolFence', 'å': 'spruce', 'ë': 'lockers', 'ï': 'bench', 'õ': 'desk', 'œ': 'schoolPlant',
  'Ü': 'artWall', 'Ÿ': 'board', 'ú': 'toyShelf',
  // nad morzem (budkę z lodami obsługuje js/story.js: iceShop)
  'ţ': 'signpost', 'ŕ': 'windbreak', 'ž': 'sandcastle',
};

// Przejścia między mapami: wejście na kafelek `tile` na mapie `map`
// przenosi na mapę `to`, na pozycję (x, y), z twarzą w kierunku `dir`.
// `at: [x, y]` – gdy na mapie jest kilka takich samych kafelków przejścia
// (albo lista kafelków `at: [[x, y], [x, y]]`, np. szerokie schody).
// `pack: true` – tędy wychodzi się tylko z plecakiem na plecach (bez niego mama przypomina z góry).
// `day: true` – tędy wychodzi się tylko w dzień (w nocy mama woła, że czas spać).
// `dirt: true` – tędy wychodzi się na dwór: Helenka się brudzi i przed snem musi się znowu wykąpać.
export const DOORS = [
  { map: 'house',   tile: 'D', to: 'out',     x: 5,  y: 5, dir: 'down', pack: true, day: true, dirt: true },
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
  { map: 'babcia',    tile: 'Ł', to: 'babciaDom', x: 1, y: 13, dir: 'right' },
  { map: 'babciaDom', tile: 'D', to: 'babcia',    x: 7, y: 7,  dir: 'down' },
  // przedszkole nr 14: wejście, dwie pary schodów na piętro (po lewej i po prawej od szatni)
  { map: 'przedszkole',       tile: 'é', to: 'przedszkoleParter', x: 11, y: 9,  dir: 'up' },
  { map: 'przedszkoleParter', tile: 'D', to: 'przedszkole',       x: 10, y: 13, dir: 'down' },
  { map: 'przedszkoleParter', tile: '^', at: [[2, 2], [3, 2]],   to: 'przedszkolePietro', x: 6,  y: 8, dir: 'up' },
  { map: 'przedszkoleParter', tile: '^', at: [[23, 2], [24, 2]], to: 'przedszkolePietro', x: 22, y: 8, dir: 'up' },
  { map: 'przedszkolePietro', tile: 'v', at: [[5, 9], [6, 9]],   to: 'przedszkoleParter', x: 2,  y: 3, dir: 'down' },
  { map: 'przedszkolePietro', tile: 'v', at: [[22, 9], [23, 9]], to: 'przedszkoleParter', x: 23, y: 3, dir: 'down' },
  // nad morzem: ścieżką przez las z parkingu na molo i z powrotem
  { map: 'plazaParking', tile: 'E', to: 'plaza',        x: 12, y: 1,  dir: 'down' },
  { map: 'plaza',        tile: 'E', to: 'plazaParking', x: 11, y: 13, dir: 'up' },
];

// OPELEK – nasze auto. Stoi na chodniku przy ulicy (2 kafelki ó obok siebie).
// Na każdej mapie, gdzie parkuje: x, y – lewy kafelek auta, exit – gdzie wysiada Helenka,
// to – dokąd Opelek zwykle jedzie z tej mapy (spod domu rano najpierw do przedszkola:
// SCHOOL niżej, a po przedszkolu nad morze: BEACH niżej). col – kolor auta.
// Wiersz pod autem to droga: tędy Opelek przyjeżdża z lewej i odjeżdża w prawo.
export const OPELEK = {
  // col: '#e5484d',
  col: '#b9b9b9',
  spots: {
    out:    { x: 7, y: 8, exit: [7, 7], to: 'babcia' },
    babcia: { x: 8, y: 9, exit: [8, 8], to: 'out' },
    przedszkole: { x: 8, y: 17, exit: [8, 16], to: 'out' },
    plazaParking: { x: 7, y: 2, exit: [7, 3], to: 'out' },
  },
};

// NAD MORZEM: po przedszkolu mama, tata i Helenka jadą Opelkiem na parking `parking`,
// a stamtąd przez las idą na molo i plażę (mapa `map`).
// kiosk – kafelek budki z lodami. towel – lewy górny róg ręcznika (3×2 kafelki), który mama
// rozkłada na piasku, kiedy wszyscy mają już lody. seats – kto siedzi na ręczniku (od lewej;
// 'hela' to bohaterka) i jakiego koloru ma gałkę lodów. Lodów jest tyle, ile miejsc na ręczniku.
export const BEACH = {
  parking: 'plazaParking', map: 'plaza', kiosk: 'Ľ', towel: [2, 7],
  seats: [['tataPl', '#fff1c6'], ['hela', '#ff8fb8'], ['mamaPl', '#7a4a2a']],
};

// PRZEDSZKOLE nr 14: tata przywozi Helenkę Opelkiem na mapę `map` i odprowadza ją
// pod drzwi – na kafelek `door` (przed drzwiami wejściowymi). Odbiera ją mama.
// table – stolik, przy którym Helenka rysuje malinkę; cot – leżaczek z maluszkiem.
export const SCHOOL = { map: 'przedszkole', door: [10, 13], table: 'ÿ', cot: 'ù' };

// Obiad u babci: wejście w stół `tile` na mapie `map`.
export const LUNCH = { map: 'babciaDom', tile: 't' };

// TATA wychodzi z sypialni przez drzwi `door` do korytarza (kolumny od `hall` w prawo),
// kiedy Helenka ma się wykąpać, a ma jeszcze plecak na plecach.
export const TATA = { map: 'house', door: [10, 6], hall: 11 };

// Miejsce startu: sypialnia.
export const START = { map: 'house', x: 5, y: 5, dir: 'down' };
