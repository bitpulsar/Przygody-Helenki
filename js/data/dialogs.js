// DIALOGI – każda linia to [kto mówi, tekst]. Pusty "kto" = narrator.
// W tekstach można używać: {name} – imię bohaterki, {stars}, {total}, {flowers}, {need},
// {toys} – wypróbowane zabawki na placu, {alltoys} – ile ich jest.
export const T = {
  intro: [
    ['', 'CZEŚĆ, {name}! DZIŚ JEST DZIEŃ WIELKICH PRZYGÓD.'],
    ['', 'BUDZISZ SIĘ W SYPIALNI. SCHODY PROWADZĄ NA GÓRĘ DO KUCHNI I NA DÓŁ DO PIWNICY.'],
    ['', 'ROZEJRZYJ SIĘ PO DOMU. MOŻE KTOŚ POTRZEBUJE POMOCY? WYKRZYKNIK POKAZUJE, Z KIM WARTO POROZMAWIAĆ.'],
    ['', 'PODEJDŹ TEŻ DO RÓŻNYCH RZECZY W DOMU I DO ZABAWEK NA PLACU. ZOBACZYSZ, CO SIĘ STANIE!'],
  ],
  reset: [['', 'NOWA PRZYGODA! WSZYSTKIE GWIAZDKI WRÓCIŁY NA SWOJE MIEJSCA.']],

  mamaStart: [
    ['MAMA', 'DZIEŃ DOBRY, CÓRECZKO! W OGRODZIE I W PARKU ZAKWITŁY KWIATKI.'],
    ['MAMA', 'PRZYNIESIESZ MI {need} DO WAZONU? WYJŚCIE JEST NA DOLE, W KORYTARZU.'],
  ],
  mamaProgress: [['MAMA', 'MASZ JUŻ {flowers} Z {need} KWIATKÓW. SZUKAJ DALEJ!']],
  mamaDone: [
    ['MAMA', 'JAKIE PIĘKNE! DZIĘKUJĘ, KOCHANIE. MASZ CIASTECZKO!'],
    ['MAMA', 'AHA… TATA ZGUBIŁ W SYPIALNI MAŁY ZŁOTY KLUCZ. MOŻE GO ZNAJDZIESZ?'],
    ['MAMA', 'TYLKO CICHUTKO. TATA JESZCZE ŚPI!'],
  ],
  mamaAfter: [['MAMA', 'UWAŻAJ NA SIEBIE W PARKU, {name}!']],

  // Zakupy w Aldi (po kwiatkach)
  mamaShop: [
    ['MAMA', '{name}, MAM JESZCZE JEDNĄ PROŚBĘ.'],
    ['MAMA', 'KUP W SKLEPIE ALDI BANANY I MLEKO.'],
    ['MAMA', 'SKLEP JEST NA LEWO, NA KOŃCU ULICY. TU MASZ MONETĘ!'],
  ],
  mamaShopWait: [['MAMA', 'PAMIĘTASZ? BANANY I MLEKO Z ALDI. SKLEP JEST NA LEWO.']],
  mamaShopDone: [
    ['MAMA', 'BANANY I MLEKO! JESTEŚ WIELKĄ POMOCNICĄ.'],
    ['MAMA', 'ZA ZAKUPY DOSTAJESZ GWIAZDKĘ!'],
  ],
  kasaHello: [['PANI KASJERKA', 'DZIEŃ DOBRY! ZAPRASZAMY NA ZAKUPY.']],
  kasaNeed: [
    ['PANI KASJERKA', 'DZIEŃ DOBRY! CZEGO SZUKASZ?'],
    ['PANI KASJERKA', 'BANANY SĄ PRZY OWOCACH, A MLEKO PRZY LODÓWCE.'],
  ],
  kasaPay: [
    ['PANI KASJERKA', 'BANANY I MLEKO. TO BĘDZIE JEDNA MONETA.'],
    ['', 'PŁACISZ MONETĄ. PIK! PANI KASJERKA PAKUJE ZAKUPY DO SIATKI.'],
    ['PANI KASJERKA', 'DZIĘKUJĘ! DO WIDZENIA!'],
  ],
  kasaAfter: [['PANI KASJERKA', 'DO WIDZENIA, {name}! POZDRÓW MAMĘ.']],

  catStart: [
    ['GACEK', 'MIAU… MIAU…'],
    ['', 'GACEK TO SZARY DACHOWIEC W CZARNE CĘTKI. ZGUBIŁ SWOJĄ CZERWONĄ PIŁECZKĘ.'],
    ['', 'CHYBA POTOCZYŁA SIĘ DO PIWNICY.'],
  ],
  catGive: [
    ['GACEK', 'MRRRAU!'],
    ['', 'GACEK BAWI SIĘ PIŁECZKĄ I PRZYNOSI CI COŚ BŁYSZCZĄCEGO… GWIAZDKĘ!'],
  ],
  catAfter: [['GACEK', 'MRRR… (GACEK MRUCZY Z RADOŚCI.)']],

  // Gargamel – brązowy wilczur z parku. Za ciasteczko zostaje przyjacielem.
  dogStart: [
    ['GARGAMEL', 'HAU HAU! CZEŚĆ, {name}! JESTEM GARGAMEL.'],
    ['GARGAMEL', 'WIDZIAŁEM, ŻE W PIASKOWNICY COŚ BŁYSZCZY!'],
    ['GARGAMEL', 'A TA STARA SKRZYNIA POD DRZEWEM OTWIERA SIĘ MAŁYM ZŁOTYM KLUCZEM. HAU!'],
    ['GARGAMEL', 'IDŹ ULICĄ W PRAWO, TO DOJDZIESZ NA PLAC ZABAW!'],
    ['GARGAMEL', 'JESTEM TROCHĘ GŁODNY… MASZ MOŻE CIASTECZKO? HAU!'],
  ],
  dogWait: [
    ['GARGAMEL', 'HAU! MARZĘ O CIASTECZKU.'],
    ['', 'MAMA W KUCHNI NA GÓRZE MA PYSZNE CIASTECZKA.'],
  ],
  dogGive: [
    ['', 'DAJESZ GARGAMELOWI CIASTECZKO. CHRUP, CHRUP!'],
    ['GARGAMEL', 'HAU HAU! TERAZ JESTEŚMY PRZYJACIÓŁMI!'],
    ['', 'GARGAMEL MERDA OGONEM I OD TERAZ CHODZI ZA TOBĄ. DOSTAJESZ GWIAZDKĘ!'],
  ],
  dogAfter: [['GARGAMEL', 'HAU! (GARGAMEL IDZIE ZA TOBĄ I MACHA OGONEM.)']],

  zuziaStart: [
    ['ZUZIA', 'CZEŚĆ, {name}! POBAWISZ SIĘ ZE MNĄ?'],
    ['ZUZIA', 'TYLKO… ZGUBIŁAM MOJĄ NIEBIESKĄ ŁOPATKĘ. CHYBA W PIASKOWNICY W PARKU.'],
  ],
  zuziaGive: [
    ['ZUZIA', 'MOJA ŁOPATKA! DZIĘKUJĘ!'],
    ['ZUZIA', 'ZNALAZŁAM W PIASKU COŚ BŁYSZCZĄCEGO. PROSZĘ, TO DLA CIEBIE… GWIAZDKA!'],
  ],
  zuziaAfter: [
    ['ZUZIA', 'ZJEŻDŻALNIA JEST SUPER! WEJDŹ NA NIĄ, A POTEM NA HUŚTAWKĘ!'],
    ['ZUZIA', 'JEST TU JESZCZE KARUZELA, BUJAK I WAŻKA. SPRÓBUJ WSZYSTKIEGO!'],
  ],

  // Zabawy na placu (kafelki z RIDES w js/data/rides.js)
  slide: [
    ['', 'WCHODZISZ PO DRABINCE NA SAMĄ GÓRĘ…'],
    ['', 'ZJUUUUU! ZJECHAŁAŚ NA DÓŁ. ALE SZYBKO!'],
  ],
  swing: [
    ['', 'SIADASZ NA HUŚTAWCE. HOP! W GÓRĘ I W DÓŁ!'],
    ['', 'TRZYMAJ SIĘ MOCNO, {name}!'],
  ],
  merry: [['', 'KARUZELA KRĘCI SIĘ W KÓŁKO. WSZYSTKO WIRUJE!']],
  rocker: [['', 'BUJAK NA SPRĘŻYNIE: HOP, HOP, HOP! JAK NA KONIKU.']],
  seesaw: [['', 'WAŻKA RAZ W GÓRĘ, RAZ W DÓŁ. MIŚ HUŚTA SIĘ RAZEM Z TOBĄ!']],
  toysAll: [
    ['', 'WYPRÓBOWAŁAŚ WSZYSTKIE ZABAWKI NA PLACU ZABAW!'],
    ['', 'ZA ODWAGĘ DOSTAJESZ GWIAZDKĘ!'],
  ],

  // Rzeczy w domu (kafelki z TOUCH w maps.js)
  tata: [
    ['TATA', 'CHRRR… CHRRR…'],
    ['TATA', 'MMM… ZŁOTY KLUCZ… KOŁO KAPCI… CHRRR…'],
    ['', 'TATA JESZCZE ŚPI. CIII!'],
  ],
  toilet: [['', 'SZUUU! WODA SPŁUKANA. TERAZ UMYJ RĄCZKI!']],
  sink: [['', 'MYJESZ RĄCZKI NIEBIESKIM MYDEŁKIEM. CZYŚCIUTKO!']],
  stove: [['', 'NA KUCHENCE GOTUJE SIĘ OBIAD. UWAGA, GORĄCE!']],
  flowerPot: [['', 'RÓŻOWY KWIATEK W DONICZCE. MAMA BARDZO LUBI KWIATKI.']],
  backpack: [
    ['', 'NA WIESZAKU WISI TWÓJ NIEBIESKI PLECAK.'],
    ['', 'TO W NIM CHOWASZ WSZYSTKO, CO ZNAJDZIESZ!'],
  ],
  lamp: [['', 'LAMPKA NOCNA. KLIK! KLIK!']],
  mirror: [
    ['', 'OKRĄGŁE LUSTRO. WIDZISZ W NIM SIEBIE!'],
    ['', 'ŁADNIE DZIŚ WYGLĄDASZ, {name}!'],
  ],
  mic: [
    ['', 'ŚPIEWASZ DO MIKROFONU. LA LA LA!'],
    ['', 'PIĘKNIE! BRAWO, {name}!'],
  ],
  castle: [['', 'ZIELONY ZAMEK Z KLOCKÓW. KTOŚ GO PIĘKNIE ZBUDOWAŁ!']],
  teddy: [
    ['', 'W PUDLE SIEDZI RÓŻOWY MIŚ.'],
    ['', 'PRZYTULASZ GO MOCNO. MIŚ SIĘ CIESZY!'],
  ],

  // Aldi i sklep (kafelki z TOUCH w maps.js)
  carts: [['', 'WÓZKI NA ZAKUPY. STOJĄ GRZECZNIE W RZĘDZIE.']],
  car: [['', 'SAMOCHÓD NA PARKINGU. KTOŚ ROBI ZAKUPY.']],
  shelf: [['', 'PÓŁKA PEŁNA MAKARONU, PŁATKÓW I SŁOIKÓW.']],
  fridge: [['', 'LODÓWKA. BRRR, ALE ZIMNO! TU SĄ MLEKO I JOGURTY.']],
  fruit: [['', 'SKRZYNKI Z OWOCAMI: JABŁKA, POMARAŃCZE I BANANY!']],
  till: [['', 'KASA. TU SIĘ PŁACI ZA ZAKUPY.']],

  chestLocked: [['', 'STARA SKRZYNIA JEST ZAMKNIĘTA NA KŁÓDKĘ. POTRZEBNY JEST KLUCZ.']],
  chestEmpty: [['', 'SKRZYNIA JEST PUSTA. TELESKOP MASZ W PLECAKU.']],
  chestOpen: [
    ['', 'KLIK! SKRZYNIA SIĘ OTWIERA…'],
    ['', 'W ŚRODKU JEST PRAWDZIWY TELESKOP!'],
  ],
  chestNeedStars: [['', 'KIEDY ZBIERZESZ WSZYSTKIE GWIAZDKI ({stars}/{total}), SPÓJRZ PRZEZ TELESKOP W NIEBO!']],

  win: [
    ['', 'MASZ WSZYSTKIE GWIAZDKI I TELESKOP. ROBI SIĘ CIEMNO…'],
    ['', 'CZAS SPOJRZEĆ W NIEBO!'],
  ],
  ending: '{name} ZEBRAŁA WSZYSTKIE {total} GWIAZDEK, POMOGŁA MAMIE, GACKOWI I ZUZI, ZROBIŁA ZAKUPY W ALDI, ZAPRZYJAŹNIŁA SIĘ Z GARGAMELEM I ZNALAZŁA TELESKOP. TERAZ KAŻDA ZEBRANA GWIAZDKA ŚWIECI NA NIEBIE I UKŁADA SIĘ W JEJ WŁASNY GWIAZDOZBIÓR.',
};

// Teksty zadań w panelu bocznym.
export const QUESTS = {
  stars: 'ZBIERZ WSZYSTKIE GWIAZDKI ({stars}/{total})',
  mama0: 'POROZMAWIAJ Z MAMĄ W KUCHNI NA GÓRZE',
  mama1: 'KWIATKI DLA MAMY ({flowers}/{need})',
  mama2: 'KWIATKI DLA MAMY',
  cat0: 'GACEK W SYPIALNI JEST SMUTNY',
  cat1: 'ZNAJDŹ PIŁECZKĘ GACKA',
  dog0: 'POZNAJ PIESKA W PARKU',
  dog1: 'DAJ GARGAMELOWI CIASTECZKO',
  toys: 'WYPRÓBUJ ZABAWKI NA PLACU ({toys}/{alltoys})',
  chest0: 'TAJEMNICZA SKRZYNIA W PARKU',
  zuzia0: 'ZUZIA NA PLACU ZABAW',
  zuzia1: 'ZNAJDŹ ŁOPATKĘ ZUZI',
  chestKey: 'MASZ KLUCZ! OTWÓRZ SKRZYNIĘ W PARKU',
  chest2: 'TELESKOP ZE SKRZYNI',
  zakupy0: 'MAMA MA JESZCZE JEDNĄ PROŚBĘ',
  zakupy1: 'KUP W ALDI BANANY I MLEKO',
  zakupy2: 'ZANIEŚ ZAKUPY MAMIE',
  zakupy3: 'ZAKUPY DLA MAMY',
};

export function fill(text, vars) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
export function lines(key, vars) {
  return T[key].map(([who, txt]) => [who, fill(txt, vars)]);
}
