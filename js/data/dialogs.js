// DIALOGI – każda linia to [kto mówi, tekst]. Pusty "kto" = narrator.
// W tekstach można używać: {name} – imię bohaterki, {stars}, {total}, {flowers}, {need},
// {toys} – wypróbowane zabawki na placu, {alltoys} – ile ich jest.
export const T = {
  intro: [
    ['', 'Cześć, {name}! Dziś jest dzień wielkich przygód.'],
    ['', 'Budzisz się w sypialni. Schody prowadzą na górę do kuchni i na dół do piwnicy.'],
    ['', 'Rozejrzyj się po domu. Może ktoś potrzebuje pomocy? Wykrzyknik pokazuje, z kim warto porozmawiać.'],
    ['', 'Podejdź też do różnych rzeczy w domu i do zabawek na placu. Zobaczysz, co się stanie!'],
  ],
  reset: [['', 'Nowa przygoda! Wszystkie gwiazdki wróciły na swoje miejsca.']],

  mamaStart: [
    ['Mama', 'Dzień dobry, córeczko! W ogrodzie i w parku zakwitły kwiatki.'],
    ['Mama', 'Przyniesiesz mi {need} do wazonu? Wyjście jest na dole, w korytarzu.'],
  ],
  mamaProgress: [['Mama', 'Masz już {flowers} z {need} kwiatków. Szukaj dalej!']],
  mamaDone: [
    ['Mama', 'Jakie piękne! Dziękuję, kochanie. Masz ciasteczko!'],
    ['Mama', 'Aha… tata zgubił w sypialni mały złoty klucz. Może go znajdziesz?'],
    ['Mama', 'Tylko cichutko. Tata jeszcze śpi!'],
  ],
  mamaAfter: [['Mama', 'Uważaj na siebie w parku, {name}!']],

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
    ['Gacek', 'Miau… miau…'],
    ['', 'Gacek to szary dachowiec w czarne cętki. Zgubił swoją czerwoną piłeczkę.'],
    ['', 'Chyba potoczyła się do piwnicy.'],
  ],
  catGive: [
    ['Gacek', 'Mrrrau!'],
    ['', 'Gacek bawi się piłeczką i przynosi ci coś błyszczącego… Gwiazdkę!'],
  ],
  catAfter: [['Gacek', 'Mrrr… (Gacek mruczy z radości.)']],

  // Gargamel – brązowy wilczur z parku. Za ciasteczko zostaje przyjacielem.
  dogStart: [
    ['Gargamel', 'Hau hau! Cześć, {name}! Jestem Gargamel.'],
    ['Gargamel', 'Widziałem, że w piaskownicy coś błyszczy!'],
    ['Gargamel', 'A ta stara skrzynia pod drzewem otwiera się małym złotym kluczem. Hau!'],
    ['Gargamel', 'Idź ulicą w prawo, to dojdziesz na plac zabaw!'],
    ['Gargamel', 'Jestem trochę głodny… Masz może ciasteczko? Hau!'],
  ],
  dogWait: [
    ['Gargamel', 'Hau! Marzę o ciasteczku.'],
    ['', 'Mama w kuchni na górze ma pyszne ciasteczka.'],
  ],
  dogGive: [
    ['', 'Dajesz Gargamelowi ciasteczko. Chrup, chrup!'],
    ['Gargamel', 'Hau hau! Teraz jesteśmy przyjaciółmi!'],
    ['', 'Gargamel merda ogonem i od teraz chodzi za tobą. Dostajesz gwiazdkę!'],
  ],
  dogAfter: [['Gargamel', 'Hau! (Gargamel idzie za tobą i macha ogonem.)']],

  zuziaStart: [
    ['Zuzia', 'Cześć, {name}! Pobawisz się ze mną?'],
    ['Zuzia', 'Tylko… zgubiłam moją niebieską łopatkę. Chyba w piaskownicy w parku.'],
  ],
  zuziaGive: [
    ['Zuzia', 'Moja łopatka! Dziękuję!'],
    ['Zuzia', 'Znalazłam w piasku coś błyszczącego. Proszę, to dla ciebie… Gwiazdka!'],
  ],
  zuziaAfter: [
    ['Zuzia', 'Zjeżdżalnia jest super! Wejdź na nią, a potem na huśtawkę!'],
    ['Zuzia', 'Jest tu jeszcze karuzela, bujak i ważka. Spróbuj wszystkiego!'],
  ],

  // Zabawy na placu (kafelki z RIDES w js/data/rides.js)
  slide: [
    ['', 'Wchodzisz po drabince na samą górę…'],
    ['', 'Zjuuuuu! Zjechałaś na dół. Ale szybko!'],
  ],
  swing: [
    ['', 'Siadasz na huśtawce. Hop! W górę i w dół!'],
    ['', 'Trzymaj się mocno, {name}!'],
  ],
  merry: [['', 'Karuzela kręci się w kółko. Wszystko wiruje!']],
  rocker: [['', 'Bujak na sprężynie: hop, hop, hop! Jak na koniku.']],
  seesaw: [['', 'Ważka raz w górę, raz w dół. Miś huśta się razem z tobą!']],
  toysAll: [
    ['', 'Wypróbowałaś wszystkie zabawki na placu zabaw!'],
    ['', 'Za odwagę dostajesz gwiazdkę!'],
  ],

  // Rzeczy w domu (kafelki z TOUCH w maps.js)
  tata: [
    ['Tata', 'Chrrr… chrrr…'],
    ['Tata', 'Mmm… złoty klucz… koło kapci… chrrr…'],
    ['', 'Tata jeszcze śpi. Ciii!'],
  ],
  toilet: [['', 'Szuuu! Woda spłukana. Teraz umyj rączki!']],
  sink: [['', 'Myjesz rączki niebieskim mydełkiem. Czyściutko!']],
  stove: [['', 'Na kuchence gotuje się obiad. Uwaga, gorące!']],
  flowerPot: [['', 'Różowy kwiatek w doniczce. Mama bardzo lubi kwiatki.']],
  backpack: [
    ['', 'Na wieszaku wisi twój niebieski plecak.'],
    ['', 'To w nim chowasz wszystko, co znajdziesz!'],
  ],
  lamp: [['', 'Lampka nocna. Klik! Klik!']],
  mirror: [
    ['', 'Okrągłe lustro. Widzisz w nim siebie!'],
    ['', 'Ładnie dziś wyglądasz, {name}!'],
  ],
  mic: [
    ['', 'Śpiewasz do mikrofonu. La la la!'],
    ['', 'Pięknie! Brawo, {name}!'],
  ],
  castle: [['', 'Zielony zamek z klocków. Ktoś go pięknie zbudował!']],
  teddy: [
    ['', 'W pudle siedzi różowy miś.'],
    ['', 'Przytulasz go mocno. Miś się cieszy!'],
  ],

  // Aldi i sklep (kafelki z TOUCH w maps.js)
  carts: [['', 'WÓZKI NA ZAKUPY. STOJĄ GRZECZNIE W RZĘDZIE.']],
  car: [['', 'SAMOCHÓD NA PARKINGU. KTOŚ ROBI ZAKUPY.']],
  shelf: [['', 'PÓŁKA PEŁNA MAKARONU, PŁATKÓW I SŁOIKÓW.']],
  fridge: [['', 'LODÓWKA. BRRR, ALE ZIMNO! TU SĄ MLEKO I JOGURTY.']],
  fruit: [['', 'SKRZYNKI Z OWOCAMI: JABŁKA, POMARAŃCZE I BANANY!']],
  till: [['', 'KASA. TU SIĘ PŁACI ZA ZAKUPY.']],

  chestLocked: [['', 'Stara skrzynia jest zamknięta na kłódkę. Potrzebny jest klucz.']],
  chestEmpty: [['', 'Skrzynia jest pusta. Teleskop masz w plecaku.']],
  chestOpen: [
    ['', 'Klik! Skrzynia się otwiera…'],
    ['', 'W środku jest prawdziwy TELESKOP!'],
  ],
  chestNeedStars: [['', 'Kiedy zbierzesz wszystkie gwiazdki ({stars}/{total}), spójrz przez teleskop w niebo!']],

  win: [
    ['', 'Masz wszystkie gwiazdki i teleskop. Robi się ciemno…'],
    ['', 'Czas spojrzeć w niebo!'],
  ],
  ending: '{name} zebrała wszystkie {total} gwiazdek, pomogła mamie, Gackowi i Zuzi, zrobiła zakupy w Aldi, zaprzyjaźniła się z Gargamelem i znalazła teleskop. Teraz każda zebrana gwiazdka świeci na niebie i układa się w jej własny gwiazdozbiór.',
};

// Teksty zadań w panelu bocznym.
export const QUESTS = {
  stars: 'Zbierz wszystkie gwiazdki ({stars}/{total})',
  mama0: 'Porozmawiaj z mamą w kuchni na górze',
  mama1: 'Kwiatki dla mamy ({flowers}/{need})',
  mama2: 'Kwiatki dla mamy',
  cat0: 'Gacek w sypialni jest smutny',
  cat1: 'Znajdź piłeczkę Gacka',
  dog0: 'Poznaj pieska w parku',
  dog1: 'Daj Gargamelowi ciasteczko',
  toys: 'Wypróbuj zabawki na placu ({toys}/{alltoys})',
  chest0: 'Tajemnicza skrzynia w parku',
  zuzia0: 'Zuzia na placu zabaw',
  zuzia1: 'Znajdź łopatkę Zuzi',
  chestKey: 'Masz klucz! Otwórz skrzynię w parku',
  chest2: 'Teleskop ze skrzyni',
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
