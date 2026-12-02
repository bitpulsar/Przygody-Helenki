// DIALOGI – każda linia to [kto mówi, tekst]. Pusty "kto" = narrator.
// W tekstach można używać: {name} – imię bohaterki, {stars}, {total}, {flowers}, {need}.
export const T = {
  intro: [
    ['', 'Cześć, {name}! Dziś jest dzień wielkich przygód.'],
    ['', 'Budzisz się w sypialni. Schody prowadzą na górę do kuchni i na dół do piwnicy.'],
    ['', 'Rozejrzyj się po domu. Może ktoś potrzebuje pomocy? Wykrzyknik pokazuje, z kim warto porozmawiać.'],
    ['', 'Podejdź też do różnych rzeczy w domu. Zobaczysz, co się stanie!'],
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

  catStart: [
    ['Mruczek', 'Miau… miau…'],
    ['', 'Mruczek zgubił swoją czerwoną piłeczkę. Chyba potoczyła się do piwnicy.'],
  ],
  catGive: [
    ['Mruczek', 'Mrrrau!'],
    ['', 'Mruczek bawi się piłeczką i przynosi ci coś błyszczącego… Gwiazdkę!'],
  ],
  catAfter: [['Mruczek', 'Mrrr… (Mruczek mruczy z radości.)']],

  dog: [
    ['Burek', 'Hau hau! Cześć, {name}!'],
    ['Burek', 'Widziałem, że w piaskownicy coś błyszczy!'],
    ['Burek', 'A ta stara skrzynia pod drzewem otwiera się małym złotym kluczem. Hau!'],
    ['Burek', 'Idź ulicą w prawo, to dojdziesz na plac zabaw!'],
  ],

  zuziaStart: [
    ['Zuzia', 'Cześć, {name}! Pobawisz się ze mną?'],
    ['Zuzia', 'Tylko… zgubiłam moją niebieską łopatkę. Chyba w piaskownicy w parku.'],
  ],
  zuziaGive: [
    ['Zuzia', 'Moja łopatka! Dziękuję!'],
    ['Zuzia', 'Znalazłam w piasku coś błyszczącego. Proszę, to dla ciebie… Gwiazdka!'],
  ],
  zuziaAfter: [['Zuzia', 'Zjeżdżalnia jest super! Wpadaj jutro!']],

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
  ending: '{name} zebrała wszystkie {total} gwiazdek, pomogła mamie, Mruczkowi i Zuzi i znalazła teleskop. Teraz każda zebrana gwiazdka świeci na niebie i układa się w jej własny gwiazdozbiór.',
};

// Teksty zadań w panelu bocznym.
export const QUESTS = {
  stars: 'Zbierz wszystkie gwiazdki ({stars}/{total})',
  mama0: 'Porozmawiaj z mamą w kuchni na górze',
  mama1: 'Kwiatki dla mamy ({flowers}/{need})',
  mama2: 'Kwiatki dla mamy',
  cat0: 'Mruczek w sypialni jest smutny',
  cat1: 'Znajdź piłeczkę Mruczka',
  chest0: 'Tajemnicza skrzynia w parku',
  zuzia0: 'Zuzia na placu zabaw',
  zuzia1: 'Znajdź łopatkę Zuzi',
  chestKey: 'Masz klucz! Otwórz skrzynię w parku',
  chest2: 'Teleskop ze skrzyni',
};

export function fill(text, vars) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
export function lines(key, vars) {
  return T[key].map(([who, txt]) => [who, fill(txt, vars)]);
}
