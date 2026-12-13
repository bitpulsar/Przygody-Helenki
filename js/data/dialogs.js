// DIALOGI – każda linia to [kto mówi, tekst]. Pusty "kto" = narrator.
// W tekstach można używać: {name} – imię bohaterki, {stars}, {total}, {flowers}, {need},
// {toys} – wypróbowane zabawki na placu, {alltoys} – ile ich jest,
// {shelved} – produkty odłożone na regały w Aldiku, {shelves} – ile jest regałów,
// {gifts} – prezenty od dzieci, {kids} – ile jest dzieci,
// {dept} i {item} – dział i produkt regału, przy którym stoi Helenka,
// {stock} – towar w koszu albo lodówce, przy której stoi Helenka,
// {color} i {owner} – kolor ręcznika, przy którym stoi Helenka, i czyj on jest,
// {fort} – poduszki ułożone na dywanie u babci, {fortneed} – ile ich trzeba na domek z poduszek,
// {crayons} i {crayonneed} – kredki dla pani Joanny w przedszkolu (zebrane i potrzebne),
// {naps} i {plushneed} – maluszki, które już śpią, i ile jest przytulanek (i maluszków),
// {shells} i {shellneed} – muszelki dla mamy nad morzem (zebrane i potrzebne),
// {coins} – monety zarobione na plaży, {iceneed} – ile lodów trzeba kupić (i ile to monet),
// {tree} i {treeneed} – bombki na choince u wujka Ernesta (powieszone i potrzebne),
// {baubles} – bombki znalezione (te na choince i te w plecaku),
// {clothes} i {clothesneed} – znalezione ciepłe rzeczy (czapka, szalik, rękawiczki),
// {hits} i {hitneed} – kogo Helenka trafiła już śnieżką i w ile osób trzeba trafić,
// {snowballs} – ile śnieżek Helenka trzyma w rękach.
// Zmienne działają też w imieniu mówiącego, np. ['{name}', '…'] – mówi sama bohaterka.
export const T = {
  intro: [
    ['', 'CZEŚĆ, {name}! DZIŚ JEST DZIEŃ WIELKICH PRZYGÓD.'],
    ['', 'BUDZISZ SIĘ W SYPIALNI. SCHODY PROWADZĄ NA GÓRĘ DO KUCHNI I NA DÓŁ DO PIWNICY.'],
    ['', 'ROZEJRZYJ SIĘ PO DOMU. MOŻE KTOŚ POTRZEBUJE POMOCY? WYKRZYKNIK POKAZUJE, Z KIM WARTO POROZMAWIAĆ.'],
    ['', 'DZIŚ TATA ZAWIEZIE CIĘ OPELKIEM DO PRZEDSZKOLA. OPELEK STOI PRZED DOMEM.'],
    ['', 'PODEJDŹ TEŻ DO RÓŻNYCH RZECZY W DOMU I DO ZABAWEK NA PLACU. ZOBACZYSZ, CO SIĘ STANIE!'],
    ['', 'SŁYSZYSZ? W KORYTARZU DZWONI TELEFON. KTO TO MOŻE BYĆ?'],
  ],
  reset: [['', 'NOWA PRZYGODA! WSZYSTKIE GWIAZDKI WRÓCIŁY NA SWOJE MIEJSCA.']],
  // skrót do Wigilii (adres gry z ?wigilia, SKIP_XMAS w maps.js); potem mama zaprasza (xmasInvite)
  skipXmas: [
    ['', 'CZEŚĆ, {name}! BUDZISZ SIĘ W SYPIALNI.'],
    ['', 'PRZEDSZKOLE, MORZE I OBIAD U BABCI DOROTKI MASZ JUŻ ZA SOBĄ.'],
    ['', 'PLECAK CZEKA NA WIESZAKU W KORYTARZU.'],
  ],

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
  mamaAfter: [['MAMA', 'DOBRANOC, CÓRECZKO!']],
  mamaNight: [['MAMA', 'DOBRANOC, CÓRECZKO! ŁÓŻECZKO CZEKA NA CIEBIE W SYPIALNI.']],
  // W nocy, zanim Helenka się wykąpie i umyje zęby
  mamaNightBath: [
    ['MAMA', 'JUŻ CIEMNO, CÓRECZKO. PRZED SNEM CZAS NA KĄPIEL!'],
    ['MAMA', 'WANNA I PRYSZNIC SĄ W ŁAZIENCE, TUŻ OBOK.'],
  ],
  mamaNightTeeth: [
    ['MAMA', 'A ZĄBKI UMYTE, CÓRECZKO?'],
    ['MAMA', 'TWOJA SZCZOTECZKA STOI W KUBECZKU PRZY UMYWALCE.'],
  ],
  // W nocy nie wychodzi się z domu.
  nightStay: [['MAMA WOŁA Z GÓRY', 'JEST JUŻ CIEMNO, CÓRECZKO. CZAS SPAĆ!']],

  // Plecak na wieszaku w korytarzu: bez niego Helenka nie wyjdzie na dwór.
  packForgot: [
    ['MAMA WOŁA Z GÓRY', 'NIE ZAPOMNIJ PLECAKA, CÓRECZKO!'],
    ['', 'PLECAK WISI NA WIESZAKU W KORYTARZU.'],
  ],
  packReady: [['{name}', 'JESTEM JUŻ GOTOWA NA NOWĄ PRZYGODĘ!']],
  packEmpty: [['', 'PUSTY WIESZAK. PLECAK MASZ JUŻ NA PLECACH!']],
  // Przed kąpielą plecak trzeba zdjąć: tata wychodzi z sypialni do korytarza (TATA w maps.js).
  tataCall: [
    ['', 'OJ! PLECAK ZAMOKNIE!'],
    ['TATA WOŁA Z DOŁU', '{name}! ZEJDŹ NA CHWILKĘ DO KORYTARZA!'],
  ],
  tataPack: [
    ['', 'Z SYPIALNI PRZYCHODZI TATA.'],
    ['TATA', 'NIE ŚPI SIĘ W PLECAKU… ZAWIEŚ GO NA WIESZAKU I LEĆ SIĘ MYĆ, KOCHANIE.'],
  ],
  packOff: [
    ['TATA WOŁA Z DOŁU', 'PLECAK NA WIESZAK, KOCHANIE!'],
    ['', 'WIESZAK JEST NA DOLE, W KORYTARZU.'],
  ],
  packHung: [['', 'PLECAK WISI NA WIESZAKU. TERAZ MOŻESZ SIĘ WYKĄPAĆ!']],
  packHungNight: [['', 'PLECAK WISI NA WIESZAKU. TERAZ DO ŁÓŻECZKA!']],
  packHungTeeth: [['', 'PLECAK WISI NA WIESZAKU. TERAZ UMYJ ZĄBKI W ŁAZIENCE NA GÓRZE!']],
  packBed: [
    ['TATA', 'CHRRR… NIE ŚPI SIĘ W PLECAKU… CHRRR…'],
    ['', 'ZAWIEŚ PLECAK NA WIESZAKU W KORYTARZU.'],
  ],

  // WYPRAWA DO BABCI DOROTKI: telefon w korytarzu, Opelek, domek z poduszek i obiad.
  phoneCall: [
    ['', 'DRYŃ, DRYŃ! PODNOSISZ SŁUCHAWKĘ.'],
    ['{name}', 'HALO?'],
    ['BABCIA DOROTKA', 'CZEŚĆ, {name}! TU BABCIA DOROTKA.'],
    ['BABCIA DOROTKA', 'ZAPRASZAM WAS DZIŚ DO SIEBIE NA OBIAD!'],
    ['BABCIA DOROTKA', 'RUDY KOTEK WICIU JUŻ NA CIEBIE CZEKA. MIAU!'],
    ['{name}', 'HURA! ZARAZ PRZYJEDZIEMY!'],
    ['', 'DO BABCI JEDZIE SIĘ OPELKIEM. STOI PRZED DOMEM, NA CHODNIKU PRZY ULICY.'],
  ],
  phoneQuiet: [['', 'TELEFON NA STOLIKU. CIII… TERAZ NIE DZWONI.']],
  carHome: [['', 'TO NASZ OPELEK. CZEKA NA WYCIECZKĘ!']],
  carGo: [
    ['', 'MAMA I TATA JUŻ SĄ! WSIADASZ DO OPELKA I ZAPINASZ PASY. KLIK!'],
    ['TATA', 'JEDZIEMY DO BABCI DOROTKI! BRUM, BRUM!'],
  ],
  carRest: [['', 'NASZ OPELEK ODPOCZYWA PO PODRÓŻY.']],
  carWait: [['', 'TO NASZ OPELEK. JESZCZE NIE CZAS WRACAĆ. BABCIA CZEKA!']],
  carBack: [
    ['', 'ROBI SIĘ CIEMNO. WSIADASZ DO OPELKA I ZAPINASZ PASY. KLIK!'],
    ['BABCIA DOROTKA', 'PA, PA! PRZYJEDŹCIE ZNOWU!'],
  ],
  arriveBabcia: [
    ['', 'JESTEŚCIE U BABCI DOROTKI!'],
    ['', 'BABCIA MIESZKA W POMARAŃCZOWYM DOMU Z DWOMA KOMINAMI. OBOK STOI ZIELONY DOMEK ULI.'],
    ['', 'NIEBIESKIE DRZWI SĄ OTWARTE. WEJDŹ DO ŚRODKA!'],
  ],
  babciaHello: [
    ['BABCIA DOROTKA', 'CZEŚĆ, {name}! JAK DOBRZE, ŻE JESTEŚ! DAJ BUZIAKA!'],
    ['BABCIA DOROTKA', 'OBIAD JESZCZE SIĘ GOTUJE.'],
    ['BABCIA DOROTKA', 'MOŻE W TYM CZASIE ZBUDUJESZ DOMEK Z PODUSZEK NA DYWANIE W SALONIE?'],
    ['BABCIA DOROTKA', 'POZBIERAJ {fortneed} PODUSZKI. SĄ W RÓŻNYCH POKOJACH.'],
  ],
  babciaFort: [['BABCIA DOROTKA', 'NA DYWANIE LEŻY JUŻ {fort} Z {fortneed} PODUSZEK. SZUKAJ DALEJ!']],
  babciaLunch: [['BABCIA DOROTKA', 'OBIAD NA STOLE! PODEJDŹ DO STOŁU, KOCHANIE.']],
  babciaBye: [['BABCIA DOROTKA', 'ROBI SIĘ CIEMNO. OPELEK CZEKA PRZED DOMEM. PA, PA!']],
  fortEmpty: [
    ['', 'MIĘCIUTKI DYWAN. TU MOŻNA ZBUDOWAĆ DOMEK Z PODUSZEK!'],
    ['', 'POTRZEBNE SĄ PODUSZKI ({fort}/{fortneed}). POSZUKAJ ICH W DOMU BABCI.'],
  ],
  fortPut: [['', 'UKŁADASZ PODUSZKI NA DYWANIE. DOMEK ROŚNIE! ({fort}/{fortneed})']],
  fortDone: [
    ['', 'OSTATNIA PODUSZKA I KOCYK NA DACH…'],
    ['', 'DOMEK Z PODUSZEK GOTOWY! WCHODZISZ DO ŚRODKA. ALE TU PRZYTULNIE!'],
  ],
  fortStar: [
    ['', 'ZA PIĘKNY DOMEK Z PODUSZEK DOSTAJESZ GWIAZDKĘ!'],
    ['BABCIA WOŁA Z KUCHNI', 'OBIAD GOTOWY! CHODŹ DO STOŁU, {name}!'],
  ],
  lunchWait: [['', 'STÓŁ JEST JUŻ NAKRYTY. OBIAD JESZCZE SIĘ GOTUJE.']],
  lunchDone: [
    ['', 'MNIAM! ZUPA POMIDOROWA Z MAKARONEM. PYSZNA!'],
    ['', 'NA DESER BABCIA DAJE NALEŚNIKI Z DŻEMEM.'],
    ['BABCIA DOROTKA', 'ALE ŁADNIE ZJADŁAŚ! ZA TO DOSTAJESZ GWIAZDKĘ.'],
    ['BABCIA DOROTKA', 'ROBI SIĘ JUŻ CIEMNO. CZAS WRACAĆ DO DOMU.'],
    ['MAMA', 'DZIĘKUJEMY ZA OBIAD! IDZIEMY DO OPELKA.'],
  ],
  lunchAfter: [['', 'PUSTE TALERZE. BYŁO PYSZNIE!']],
  wiciu: [
    ['WICIU', 'MIAU!'],
    ['', 'RUDY KOTEK WICIU OCIERA SIĘ O TWOJE NOGI. GŁASZCZESZ GO. MRRR…'],
  ],
  mamaBabcia: [['MAMA', 'ALE TU PIĘKNIE PACHNIE! BABCIA GOTUJE OBIAD.']],
  mamaBabciaBye: [['MAMA', 'JUŻ CIEMNO. WRACAMY OPELKIEM DO DOMU!']],
  tataBabcia: [['TATA', 'UWIELBIAM OBIADY U BABCI DOROTKI!']],
  tataBabciaBye: [['TATA', 'NAJADŁEM SIĘ JAK BĄK! CZAS WRACAĆ OPELKIEM.']],
  homeNight: [
    ['', 'WRÓCILIŚCIE OPELKIEM DO DOMU. JEST JUŻ CIEMNO.'],
    ['TATA', 'ALE TO BYŁ DZIEŃ! CZAS SIĘ MYĆ I SPAĆ, {name}.'],
    ['', 'ZAWIEŚ PLECAK NA WIESZAKU. WYKĄP SIĘ I UMYJ ZĄBKI W ŁAZIENCE NA GÓRZE.'],
    ['', 'POTEM POŁÓŻ SIĘ W SWOIM ŁÓŻECZKU. JUTRO DOKOŃCZYSZ PRZYGODY!'],
  ],
  winHome: [
    ['', 'WRÓCILIŚCIE OPELKIEM DO DOMU. ROBI SIĘ CIEMNO…'],
    ['', 'MASZ WSZYSTKIE GWIAZDKI, TELESKOP ZE SZKIEŁKIEM I MAPĘ NIEBA.'],
    ['', 'PATRZYSZ PRZEZ TELESKOP W NIEBO. TWOJE GWIAZDKI ŚWIECĄ TAM WSZYSTKIE RAZEM!'],
    ['', 'CZAS SPAĆ. ZAWIEŚ PLECAK NA WIESZAKU, WYKĄP SIĘ I UMYJ ZĄBKI.'],
    ['', 'POTEM POŁÓŻ SIĘ W SWOIM ŁÓŻECZKU.'],
  ],
  sleepNight: [
    ['', 'KŁADZIESZ SIĘ DO SWOJEGO ŁÓŻECZKA I PRZYKRYWASZ SIĘ KOŁDERKĄ.'],
    ['{name}', 'DOBRANOC! JUTRO DOKOŃCZĘ PRZYGODY…'],
  ],
  newDay: [
    ['', 'KUKURYKU! NASTAŁ NOWY DZIEŃ.'],
    ['', 'DZIEŃ DOBRY, {name}! WYSPAŁAŚ SIĘ?'],
    ['', 'DOKOŃCZ PRZYGODY: ZBIERZ WSZYSTKIE GWIAZDKI I SPÓJRZ PRZEZ TELESKOP W NIEBO.'],
    ['', 'PLECAK CZEKA NA WIESZAKU W KORYTARZU.'],
  ],

  // PRZEDSZKOLE NR 14: tata przywozi Opelkiem i odprowadza pod drzwi, odbiera mama.
  carSchool: [
    ['', 'TATA JUŻ CZEKA PRZY OPELKU. WSIADASZ I ZAPINASZ PASY. KLIK!'],
    ['TATA', 'JEDZIEMY DO PRZEDSZKOLA! BRUM, BRUM!'],
  ],
  carSchoolFirst: [['TATA', 'DO BABCI DOROTKI POJEDZIEMY PO PRZEDSZKOLU.']],
  arriveSchool: [
    ['', 'JESTEŚCIE POD PRZEDSZKOLEM NR 14!'],
    ['', 'TATA BIERZE CIĘ ZA RĄCZKĘ I ODPROWADZA POD DRZWI.'],
  ],
  tataBye: [
    ['TATA', 'MIŁEGO DNIA, CÓRECZKO! BAW SIĘ DOBRZE.'],
    ['TATA', 'PO POŁUDNIU ODBIERZE CIĘ MAMA. PA, PA!'],
    ['{name}', 'PA, PA, TATUSIU!'],
    ['', 'SALA MALINEK JEST NA PIĘTRZE. WEJDŹ DO ŚRODKA!'],
  ],
  carLeave: [['', 'TATA JEDZIE DO PRACY. PA, PA!']],
  carGone: [['', 'TU STAŁ OPELEK. PO POŁUDNIU PRZYJEDZIE NIM MAMA.']],
  carMama: [['', 'TO NASZ OPELEK! MAMA JUŻ PRZYJECHAŁA. CZEKA NA CIEBIE W SZATNI.']],
  carPickup: [
    ['', 'WSIADASZ Z MAMĄ DO OPELKA I ZAPINASZ PASY. KLIK!'],
    ['MAMA', 'WRACAMY DO DOMU! BRUM, BRUM!'],
  ],
  mamaCame: [
    ['', 'DZYŃ, DZYŃ! KTOŚ DZWONI DO DRZWI PRZEDSZKOLA…'],
    ['PANI DYREKTOR WOŁA', '{name}! PRZYSZŁA PO CIEBIE MAMA. CZEKA W SZATNI NA DOLE!'],
  ],
  mamaPickup: [
    ['MAMA', 'CZEŚĆ, CÓRECZKO! PRZYJECHAŁAM PO CIEBIE.'],
    ['MAMA', 'JAK BYŁO W PRZEDSZKOLU?'],
    ['{name}', 'SUPER! NARYSOWAŁAM MALINKĘ I UŚPIŁAM MALUSZKI BABCI DOROTKI!'],
    ['MAMA', 'BRAWO! TO CHODŹMY. OPELEK CZEKA PRZED PRZEDSZKOLEM.'],
  ],
  mamaCar: [['MAMA', 'WSIADAJ DO OPELKA, KOCHANIE. WRACAMY DO DOMU!']],
  // Opelek nie odjeżdża, dopóki leży tu jeszcze gwiazdka: do przedszkola i do babci już się nie wraca.
  // Między pierwszy a drugi wiersz gra wstawia podpowiedzi z STAR_HINT (niżej), gdzie szukać.
  starsLeftMama: [
    ['MAMA', 'POCZEKAJ, {name}! NIE ZEBRAŁAŚ JESZCZE WSZYSTKICH GWIAZDEK W PRZEDSZKOLU.'],
    ['MAMA', 'POSZUKAJ ICH. JA POCZEKAM PRZY OPELKU.'],
  ],
  starsLeftTata: [
    ['TATA', 'POCZEKAJ, {name}! NIE ZEBRAŁAŚ JESZCZE WSZYSTKICH GWIAZDEK U BABCI.'],
    ['TATA', 'POSZUKAJ ICH. MY POCZEKAMY PRZY OPELKU.'],
  ],
  starsLeftPlaza: [
    ['MAMA', 'POCZEKAJ, {name}! NIE ZEBRAŁAŚ JESZCZE WSZYSTKICH GWIAZDEK NAD MORZEM.'],
    ['MAMA', 'POSZUKAJ ICH. MY POCZEKAMY PRZY OPELKU.'],
  ],
  starsLeftPlazaTata: [
    ['TATA', 'POCZEKAJ, {name}! NIE ZEBRAŁAŚ JESZCZE WSZYSTKICH GWIAZDEK NAD MORZEM.'],
    ['TATA', 'POSZUKAJ ICH. MY POCZEKAMY PRZY OPELKU.'],
  ],
  // Po powrocie z przedszkola mama zaprasza nad morze (q.plaza = 1).
  homeSchool: [
    ['', 'WRÓCIŁAŚ Z MAMĄ Z PRZEDSZKOLA.'],
    ['MAMA', 'ALE BYŁ DZIEŃ! A JAKIE PIĘKNE SŁOŃCE…'],
    ['MAMA', 'TATA JUŻ WRÓCIŁ Z PRACY. JEDZIEMY CAŁĄ RODZINĄ NAD MORZE!'],
    ['', 'OPELEK STOI PRZED DOMEM. PODEJDŹ DO NIEGO, KIEDY BĘDZIESZ GOTOWA.'],
  ],
  dyrektor: [
    ['PANI DYREKTOR', 'DZIEŃ DOBRY, {name}! WITAJ W PRZEDSZKOLU NR 14.'],
    ['PANI DYREKTOR', 'SALA MALINEK JEST NA PIĘTRZE. PROWADZĄ DO NIEJ SCHODY PO LEWEJ STRONIE SZATNI.'],
    ['PANI DYREKTOR', 'A BABCIA DOROTKA PRACUJE W SALI W GŁĘBI HOLU NA PIĘTRZE. TAM IDZIE SIĘ SCHODAMI PO PRAWEJ.'],
  ],
  dyrektorMama: [['PANI DYREKTOR', 'TWOJA MAMA CZEKA W SZATNI, {name}!']],
  // Pani Joanna i pani Agnieszka z grupy Malinki: kredki, rysunek malinki i tablica.
  joannaStart: [
    ['PANI JOANNA', 'DZIEŃ DOBRY, {name}! WITAJ W SALI MALINEK.'],
    ['PANI JOANNA', 'DZIŚ KAŻDA MALINKA NARYSUJE… MALINKĘ!'],
    ['PANI JOANNA', 'ALE KTOŚ ROZSYPAŁ NASZE KREDKI. POSZUKASZ {crayonneed} KREDEK?'],
    ['PANI JOANNA', 'ZAJRZYJ DO SAL NA PIĘTRZE, NA KORYTARZ I DO SZATNI NA DOLE.'],
  ],
  joannaProgress: [['PANI JOANNA', 'MASZ JUŻ {crayons} Z {crayonneed} KREDEK. SZUKAJ DALEJ!']],
  joannaCrayons: [
    ['PANI JOANNA', 'WSZYSTKIE NASZE KREDKI! DZIĘKUJĘ, {name}.'],
    ['PANI JOANNA', 'TERAZ USIĄDŹ PRZY STOLIKU I NARYSUJ MALINKĘ.'],
  ],
  joannaDraw: [['PANI JOANNA', 'KARTKA CZEKA NA STOLIKU. NARYSUJ MALINKĘ!']],
  joannaShow: [['PANI JOANNA', 'PIĘKNA MALINKA! POKAŻ JĄ PANI AGNIESZCE.']],
  joannaAfter: [['PANI JOANNA', 'TWOJA MALINKA JEST NAJPIĘKNIEJSZA NA TABLICY!']],
  agnieszkaHello: [['PANI AGNIESZKA', 'CZEŚĆ, {name}! PANI JOANNA MA DLA CIEBIE ZADANIE.']],
  agnieszkaWait: [['PANI AGNIESZKA', 'JUŻ NIE MOGĘ SIĘ DOCZEKAĆ TWOJEGO RYSUNKU!']],
  agnieszkaHang: [
    ['PANI AGNIESZKA', 'OJEJ, JAKA PIĘKNA MALINKA!'],
    ['', 'PANI AGNIESZKA PRZYPINA TWÓJ RYSUNEK NA TABLICY.'],
    ['PANI AGNIESZKA', 'BRAWO, {name}! ZA PIĘKNY RYSUNEK DOSTAJESZ GWIAZDKĘ!'],
  ],
  agnieszkaAfter: [['PANI AGNIESZKA', 'PO ZAJĘCIACH IDZIEMY NA PLAC ZABAW ZA PRZEDSZKOLEM!']],
  table: [['', 'MAŁY STOLIK I KOLOROWE KRZESEŁKA. TU MALINKI RYSUJĄ I JEDZĄ ŚNIADANIE.']],
  tableDone: [['', 'TWÓJ RYSUNEK MALINKI JEST JUŻ GOTOWY!']],
  drawDone: [
    ['', 'RYSUJESZ CZERWONĄ KREDKĄ: KÓŁECZKO, KÓŁECZKO, KÓŁECZKO…'],
    ['', 'GOTOWE! NARYSOWAŁAŚ PIĘKNĄ MALINKĘ.'],
    ['', 'ZANIEŚ RYSUNEK PANI AGNIESZCE.'],
  ],
  // Babcia Dorotka w przedszkolu: maluszki (trzylatki) nie mogą zasnąć bez przytulanek.
  babciaPHello: [
    ['BABCIA DOROTKA', 'CZEŚĆ, {name}! TO MOJA SALA. PRACUJĘ TU Z MALUSZKAMI – TRZYLATKAMI.'],
    ['BABCIA DOROTKA', 'CZAS NA LEŻAKOWANIE, ALE MALUSZKI NIE MOGĄ ZASNĄĆ.'],
    ['BABCIA DOROTKA', 'ZGUBIŁY SWOJE PRZYTULANKI! CHYBA NA PLACU ZABAW I U PANI DYREKTOR.'],
    ['BABCIA DOROTKA', 'ZNAJDŹ {plushneed} PRZYTULANKI I DAJ JE MALUSZKOM NA LEŻACZKACH.'],
  ],
  babciaPProgress: [['BABCIA DOROTKA', 'ŚPI JUŻ {naps} Z {plushneed} MALUSZKÓW. CIII…']],
  babciaPDone: [
    ['BABCIA DOROTKA', 'WSZYSTKIE MALUSZKI ŚPIĄ. DZIĘKUJĘ, KOCHANIE!'],
    ['', 'BABCIA DOROTKA MOCNO CIĘ PRZYTULA.'],
    ['BABCIA DOROTKA', 'ZA POMOC DOSTAJESZ GWIAZDKĘ!'],
  ],
  babciaPAfter: [['BABCIA DOROTKA', 'CIII… MALUSZKI ŚPIĄ.']],
  babciaPLunch: [
    ['BABCIA DOROTKA', 'CIII… MALUSZKI ŚPIĄ.'],
    ['BABCIA DOROTKA', 'PO PRACY CZEKAM NA WAS Z OBIADEM!'],
  ],
  napGive: [
    ['', 'DAJESZ MALUSZKOWI PRZYTULANKĘ. MALUSZEK JĄ PRZYTULA I ZAMYKA OCZKA…'],
    ['', 'ZASNĄŁ! CIII… ({naps}/{plushneed})'],
  ],
  napAll: [['', 'WSZYSTKIE MALUSZKI ŚPIĄ! WRÓĆ PO CICHU DO BABCI DOROTKI.']],
  napWant: [
    ['MALUSZEK', 'CHCĘ MOJĄ PRZYTULANKĘ…'],
    ['', 'MALUSZEK NIE MOŻE ZASNĄĆ BEZ PRZYTULANKI.'],
  ],
  napAsleep: [['', 'CIII… MALUSZEK ŚPI I PRZYTULA SWOJĄ PRZYTULANKĘ.']],
  kolezanka: [
    ['KORNELIA', 'CZEŚĆ, {name}! DZIŚ RYSUJEMY MALINKI.'],
    ['KORNELIA', 'BO NASZA GRUPA TO PRZECIEŻ MALINKI!'],
  ],
  kolega: [['NATAN', 'ZA PRZEDSZKOLEM JEST PLAC ZABAW. MA ZJEŻDŻALNIĘ I HUŚTAWKI!']],
  swietlik: [
    ['KOLEŻANKA ZE ŚWIETLIKÓW', 'CZEŚĆ! JESTEM ZE ŚWIETLIKÓW. NASZA SALA JEST OBOK WASZEJ.'],
    ['KOLEŻANKA ZE ŚWIETLIKÓW', 'ŚWIETLIKI ŚWIECĄ W NOCY JAK MAŁE LATARKI!'],
  ],

  // WYCIECZKA NAD MORZE (po przedszkolu): parking w lesie, molo z budką z lodami, plaża i morze.
  carBeach: [
    ['', 'MAMA I TATA JUŻ CZEKAJĄ PRZY OPELKU. WSIADASZ I ZAPINASZ PASY. KLIK!'],
    ['TATA', 'JEDZIEMY NAD MORZE! BRUM, BRUM!'],
  ],
  carBeachFirst: [['MAMA', 'DO BABCI DOROTKI POJEDZIEMY PO PLAŻY.']],
  arrivePlaza: [
    ['', 'JESTEŚCIE NAD MORZEM! OPELEK STANĄŁ NA PARKINGU W LESIE.'],
    ['MAMA', 'IDZIEMY Z TATĄ PRZODEM ROZSTAWIĆ PARAWAN. SPOTKAMY SIĘ NA PLAŻY!'],
    ['', 'PRZY DROGOWSKAZIE ZACZYNA SIĘ ŚCIEŻKA PRZEZ LAS. PROWADZI NA MOLO.'],
  ],
  carBeachWait: [['', 'TO NASZ OPELEK. JESZCZE NIE WRACAMY. MAMA I TATA CZEKAJĄ NA PLAŻY!']],
  carBeachBack: [
    ['', 'WSIADASZ DO OPELKA I ZAPINASZ PASY. KLIK!'],
    ['TATA', 'PA, PA, MORZE! WRACAMY DO DOMU. BRUM, BRUM!'],
  ],
  homePlaza: [
    ['', 'WRÓCILIŚCIE ZNAD MORZA.'],
    ['MAMA', 'ALE TO BYŁA WYCIECZKA! DZIĘKUJEMY ZA PYSZNE LODY, {name}.'],
  ],
  // Nad morzem (kafelki z TOUCH w maps.js)
  signpost: [['', 'DROGOWSKAZ: MOLO I PLAŻA. STRZAŁKA POKAZUJE ŚCIEŻKĘ PRZEZ LAS.']],
  windbreak: [['', 'PARAWAN W PASKI. ZASŁANIA OD WIATRU.']],
  sandcastle: [['', 'ZAMEK Z PIASKU! MA TRZY WIEŻE I CHORĄGIEWKĘ.']],
  // Mama na plaży: najpierw muszelki, potem bursztyn. Za każde zadanie daje monetę.
  mamaShells: [
    ['MAMA', 'JESTEŚ, {name}! PARAWAN JUŻ STOI.'],
    ['MAMA', 'ZOBACZ, ILE MUSZELEK MORZE WYRZUCIŁO NA PIASEK!'],
    ['MAMA', 'POSZUKASZ DLA MNIE {shellneed} MUSZELEK? SĄ PO OBU STRONACH MOLA.'],
  ],
  mamaShellsProgress: [['MAMA', 'MASZ JUŻ {shells} Z {shellneed} MUSZELEK. SZUKAJ DALEJ!']],
  mamaShellsDone: [
    ['MAMA', 'JAKIE PIĘKNE MUSZELKI! POŁOŻĘ JE W DOMU NA PÓŁCE.'],
    ['MAMA', 'DZIĘKUJĘ, KOCHANIE. MASZ MONETĘ!'],
  ],
  mamaAmber: [
    ['MAMA', 'A WIESZ, CO JESZCZE MOŻNA ZNALEŹĆ NAD MORZEM? BURSZTYN!'],
    ['MAMA', 'TO ZŁOCISTY KAMYCZEK. CZASEM LEŻY W WODZIE NA PŁYCIŹNIE, TAM GDZIE JEST PŁYTKO.'],
    ['MAMA', 'POSZUKASZ GO? TYLKO NIE WCHODŹ DALEJ, TAM JEST GŁĘBOKO!'],
  ],
  mamaAmberProgress: [['MAMA', 'BURSZTYN LEŻY GDZIEŚ NA PŁYCIŹNIE. SZUKAJ W PŁYTKIEJ WODZIE!']],
  mamaAmberDone: [
    ['MAMA', 'PRAWDZIWY BURSZTYN! ALE ŚWIECI W SŁOŃCU.'],
    ['MAMA', 'BRAWO, {name}! ZA BURSZTYN TEŻ DOSTAJESZ MONETĘ.'],
  ],
  mamaSea: [['MAMA', 'POSŁUCHAJ, JAK SZUMI MORZE… SZSZSZ…']],
  // Tata na plaży: podpowiada, gdzie płacze dziewczynka i gdzie jest jej piłka.
  tataSea: [['TATA', 'ALE SŁONECZKO! DO WODY WCHODZIMY TYLKO NA PŁYCIZNĘ, TAM GDZIE JEST PŁYTKO.']],
  tataCry: [
    ['TATA', 'SŁYSZYSZ? PO DRUGIEJ STRONIE MOLA KTOŚ PŁACZE…'],
    ['TATA', 'NA DRUGĄ STRONĘ PLAŻY ZEJDZIESZ SCHODKAMI Z MOLA.'],
  ],
  tataBall: [
    ['TATA', 'PIŁKA PLAŻOWA? WIDZIAŁEM, JAK WIATR NIÓSŁ COŚ KOLOROWEGO NA MOLO.'],
    ['TATA', 'ZAJRZYJ NA SAM KONIEC MOLA!'],
  ],
  // Mała dziewczynka zgubiła piłkę plażową. Wiatr zaniósł ją na koniec mola.
  girlStart: [
    ['MAŁA DZIEWCZYNKA', 'BUUU… BUUU…'],
    ['{name}', 'CZEMU PŁACZESZ?'],
    ['MAŁA DZIEWCZYNKA', 'WIATR PORWAŁ MOJĄ PIŁKĘ PLAŻOWĄ! NIE WIEM, GDZIE POLECIAŁA… BUUU…'],
    ['{name}', 'NIE PŁACZ. POMOGĘ CI JĄ ZNALEŹĆ!'],
  ],
  girlWait: [['MAŁA DZIEWCZYNKA', 'CHLIP… ZNAJDZIESZ MOJĄ PIŁKĘ?']],
  girlGive: [
    ['MAŁA DZIEWCZYNKA', 'MOJA PIŁKA! ZNALAZŁAŚ JĄ!'],
    ['{name}', 'LEŻAŁA NA SAMYM KOŃCU MOLA.'],
    ['MAŁA DZIEWCZYNKA', 'DZIĘKUJĘ! MASZ, TO MOJA MONETA. JEST DLA CIEBIE!'],
    ['', 'DZIEWCZYNKA JUŻ SIĘ ŚMIEJE I PODRZUCA PIŁKĘ. HOP, HOP!'],
  ],
  girlAfter: [['MAŁA DZIEWCZYNKA', 'HOP, HOP! DZIĘKI TOBIE ZNOWU MAM PIŁKĘ!']],
  // Wszystkie monety z plaży: czas na lody (ICE_NEED w js/data/items.js).
  coinsAll: [
    ['', 'MASZ JUŻ {iceneed} MONETY!'],
    ['{name}', 'KUPIĘ LODY DLA SIEBIE, MAMY I TATY! BUDKA Z LODAMI STOI NA MOLO.'],
  ],
  // Budka z lodami na molo (BEACH.kiosk w maps.js)
  iceHello: [
    ['PANI Z LODAMI', 'DZIEŃ DOBRY! MAMY LODY TRUSKAWKOWE, CZEKOLADOWE I WANILIOWE.'],
    ['PANI Z LODAMI', 'JEDNE LODY KOSZTUJĄ JEDNĄ MONETĘ.'],
    ['{name}', 'CHCĘ KUPIĆ LODY DLA SIEBIE, MAMY I TATY. MUSZĘ MIEĆ {iceneed} MONETY.'],
    ['', 'POMAGAJ NA PLAŻY. MOŻE KTOŚ DA CI MONETĘ!'],
  ],
  iceBuy: [
    ['{name}', 'POPROSZĘ LODY: TRUSKAWKOWE DLA MNIE, CZEKOLADOWE DLA MAMY I WANILIOWE DLA TATY!'],
    ['', 'PŁACISZ {iceneed} MONETAMI. DZYŃ!'],
    ['PANI Z LODAMI', 'PROSZĘ BARDZO! SMACZNEGO!'],
    ['', 'ZANIEŚ LODY MAMIE I TACIE NA PLAŻĘ, ZANIM SIĘ ROZPUSZCZĄ!'],
  ],
  iceCarry: [['PANI Z LODAMI', 'SZYBKO, ZANIEŚ LODY MAMIE I TACIE, ZANIM SIĘ ROZPUSZCZĄ!']],
  iceAfter: [['PANI Z LODAMI', 'SMAKOWAŁY LODY? ZAPRASZAM ZNOWU!']],
  // Lody dla mamy i taty, a potem ręcznik na piasku i lody całą rodziną (BEACH w maps.js)
  mamaIce: [['MAMA', 'LODY DLA MNIE? CZEKOLADOWE, MOJE ULUBIONE! DZIĘKUJĘ, CÓRECZKO!']],
  tataIce: [['TATA', 'WANILIOWE! SKĄD WIEDZIAŁAŚ, ŻE TAKIE LUBIĘ? DZIĘKUJĘ!']],
  iceMama: [['', 'ZANIEŚ JESZCZE LODY MAMIE.']],
  iceTata: [['', 'ZANIEŚ JESZCZE LODY TACIE.']],
  picnicStart: [
    ['MAMA', 'ZJEDZMY JE RAZEM! ROZŁOŻĘ DUŻY RĘCZNIK.'],
    ['', 'MAMA ROZWIJA NA PIASKU RĘCZNIK W PASKI. WSZYSCY SIADAJĄ I JEDZĄ LODY.'],
  ],
  picnicDone: [
    ['{name}', 'MNIAM! TRUSKAWKOWE SĄ NAJPYSZNIEJSZE!'],
    ['TATA', 'NAJLEPSZE LODY NAD MORZEM!'],
    ['MAMA', 'DZIĘKUJEMY ZA LODY, KOCHANIE. ZA TEN PIĘKNY DZIEŃ DOSTAJESZ GWIAZDKĘ!'],
    ['MAMA', 'CZAS WRACAĆ DO DOMU. ZWIJAMY RĘCZNIK I IDZIEMY DO OPELKA.'],
    ['', 'MAMA I TATA IDĄ PRZODEM. OPELEK CZEKA NA PARKINGU ZA LASEM.'],
  ],
  mamaPa: [['MAMA', 'WSIADAJ DO OPELKA, KOCHANIE. WRACAMY DO DOMU!']],
  tataPa: [['TATA', 'ALE BYŁO FAJNIE NAD MORZEM! WSIADAJ, JEDZIEMY.']],

  // WIGILIA U WUJKA ERNESTA, CIOCI DANIELI I WIKTORII (rano po obiedzie u babci Dorotki).
  // Choinka, bitwa na śnieżki w ogrodzie i wigilijna kolacja.
  xmasInvite: [
    ['MAMA', 'DZIŚ WIGILIA, CÓRECZKO!'],
    ['MAMA', 'JEDZIEMY OPELKIEM DO WUJKA ERNESTA, CIOCI DANIELI I WIKTORII.'],
    ['TATA', 'U NICH SPADŁO DUŻO ŚNIEGU. BĘDZIE BITWA NA ŚNIEŻKI!'],
    ['', 'OPELEK STOI PRZED DOMEM. PODEJDŹ DO NIEGO, KIEDY BĘDZIESZ GOTOWA.'],
  ],
  carXmas: [
    ['', 'MAMA I TATA JUŻ CZEKAJĄ PRZY OPELKU. WSIADASZ I ZAPINASZ PASY. KLIK!'],
    ['TATA', 'JEDZIEMY NA WIGILIĘ DO WUJKA ERNESTA! BRUM, BRUM!'],
  ],
  arriveXmas: [
    ['', 'JESTEŚCIE U WUJKA ERNESTA, CIOCI DANIELI I WIKTORII!'],
    ['', 'WSZĘDZIE LEŻY ŚNIEG. NA DACHU MIGAJĄ ŚWIĄTECZNE LAMPKI.'],
    ['TATA', 'BRRR, ALE MRÓZ! SZYBKO, WCHODZIMY DO DOMU.'],
    ['', 'DRZWI Z WIEŃCEM SĄ NA KOŃCU PODJAZDU.'],
  ],
  carXmasWait: [['', 'TO NASZ OPELEK. JESZCZE NIE WRACAMY. DZIŚ WIGILIA!']],
  carXmasBack: [
    ['', 'WSIADASZ DO OPELKA I ZAPINASZ PASY. KLIK!'],
    ['WIKTORIA', 'PA, PA, {name}! WESOŁYCH ŚWIĄT!'],
    ['TATA', 'WRACAMY DO DOMU. BRUM, BRUM!'],
  ],
  homeXmas: [
    ['', 'WRÓCILIŚCIE OD WUJKA ERNESTA. JEST JUŻ CIEMNO.'],
    ['MAMA', 'ALE PIĘKNA BYŁA TA WIGILIA! CZAS SIĘ MYĆ I SPAĆ, {name}.'],
    ['', 'ZAWIEŚ PLECAK NA WIESZAKU. WYKĄP SIĘ I UMYJ ZĄBKI W ŁAZIENCE NA GÓRZE.'],
    ['', 'POTEM POŁÓŻ SIĘ W SWOIM ŁÓŻECZKU. JUTRO DOKOŃCZYSZ PRZYGODY!'],
  ],
  starsLeftXmas: [
    ['MAMA', 'POCZEKAJ, {name}! NIE ZEBRAŁAŚ JESZCZE WSZYSTKICH GWIAZDEK U WUJKA ERNESTA.'],
    ['MAMA', 'POSZUKAJ ICH. MY POCZEKAMY PRZY OPELKU.'],
  ],
  starsLeftXmasTata: [
    ['TATA', 'POCZEKAJ, {name}! NIE ZEBRAŁAŚ JESZCZE WSZYSTKICH GWIAZDEK U WUJKA ERNESTA.'],
    ['TATA', 'POSZUKAJ ICH. MY POCZEKAMY PRZY OPELKU.'],
  ],
  // Choinka: Wiktoria pochowała bombki w różnych pokojach, a gwiazdę na czubek zakłada się z rąk taty.
  treeStart: [
    ['WIKTORIA', 'CZEŚĆ, {name}! WESOŁYCH ŚWIĄT!'],
    ['WIKTORIA', 'UBIERAMY Z TATĄ CHOINKĘ. POMOŻESZ NAM?'],
    ['WIKTORIA', 'TYLKO… RANO BAWIŁAM SIĘ BOMBKAMI W CHOWANEGO. SĄ W RÓŻNYCH POKOJACH!'],
    ['WUJEK ERNEST', 'ZNAJDŹ {treeneed} BOMBEK I POWIEŚ JE NA CHOINCE. SZUKAJ NA PARTERZE I NA PIĘTRZE.'],
  ],
  wiktoriaTree: [['WIKTORIA', 'NA CHOINCE WISI JUŻ {tree} Z {treeneed} BOMBEK. SZUKAJ DALEJ!']],
  ernestTree: [
    ['WUJEK ERNEST', 'ZAJRZYJ DO SALONU, DO POKOJU WIKTORII, DO HOLU I DO SIŁOWNI.'],
    ['WUJEK ERNEST', 'SCHODY NA PIĘTRO SĄ W SIŁOWNI. TAM TEŻ COŚ BŁYSZCZY!'],
  ],
  tataTree: [['TATA', 'KIEDY BOMBKI BĘDĄ JUŻ NA CHOINCE, PODNIOSĘ CIĘ DO SAMEGO CZUBKA. ZAŁOŻYSZ GWIAZDĘ!']],
  mamaKitchen: [['MAMA', 'GOTUJEMY Z CIOCIĄ WIGILIJNĄ KOLACJĘ: BARSZCZ Z USZKAMI I PIEROGI. MNIAM!']],
  danielaKitchen: [
    ['CIOCIA DANIELA', 'CZEŚĆ, {name}! ALE UROSŁAŚ!'],
    ['CIOCIA DANIELA', 'KOLACJA BĘDZIE, KIEDY NA NIEBIE ZAŚWIECI PIERWSZA GWIAZDKA.'],
  ],
  treeLook: [
    ['', 'DUŻA ZIELONA CHOINKA. PACHNIE LASEM!'],
    ['', 'JESZCZE NIE JEST UBRANA. MOŻE WIKTORIA POTRZEBUJE POMOCY?'],
  ],
  treeNeed: [['', 'NA CHOINCE WISI {tree} Z {treeneed} BOMBEK. POSZUKAJ RESZTY W DOMU!']],
  treeHang: [['', 'WIESZASZ BOMBKI NA GAŁĄZKACH. DZYŃ! ({tree}/{treeneed})']],
  treeAll: [
    ['', 'WSZYSTKIE BOMBKI WISZĄ NA CHOINCE!'],
    ['WUJEK ERNEST', 'BRAKUJE JESZCZE GWIAZDY NA CZUBKU.'],
    ['TATA', 'CHODŹ, {name}! PODNIOSĘ CIĘ WYSOKO. HOP!'],
  ],
  treeStar: [
    ['', 'ZAKŁADASZ GWIAZDĘ NA CZUBEK CHOINKI. ZAPALAJĄ SIĘ LAMPKI!'],
    ['WIKTORIA', 'ALE PIĘKNA CHOINKA! DZIĘKUJĘ, {name}!'],
    ['WUJEK ERNEST', 'ZA POMOC DOSTAJESZ GWIAZDKĘ!'],
    ['WIKTORIA', 'A TERAZ CHODŹMY NA DWÓR! RZUCIMY SIĘ ŚNIEŻKAMI!'],
    ['', 'WIKTORIA, WUJEK ERNEST I TATA IDĄ DO OGRODU PRZED DOMEM.'],
    ['CIOCIA DANIELA', 'TYLKO UBIERZ SIĘ CIEPŁO, {name}! ZAJRZYJ DO MNIE DO KUCHNI.'],
  ],
  treeDone: [['', 'CHOINKA ŚWIECI KOLOROWYMI LAMPKAMI. NA CZUBKU BŁYSZCZY GWIAZDA!']],
  treeGifts: [['', 'POD CHOINKĄ LEŻĄ PREZENTY! OTWORZYMY JE PO KOLACJI.']],
  // Ciepłe ubrania: zapasowe rzeczy Wiktorii. Helenka ubiera się przy drzwiach, a w domu je zdejmuje.
  needWarm: [
    ['CIOCIA DANIELA WOŁA Z KUCHNI', 'NIE WYCHODŹ BEZ CZAPKI, SZALIKA I RĘKAWICZEK! NA DWORZE JEST MRÓZ.'],
    ['', 'WIKTORIA MA ZAPASOWE RZECZY. SĄ GDZIEŚ W DOMU. ({clothes}/{clothesneed})'],
  ],
  dressFirst: [
    ['', 'ZAKŁADASZ KURTKĘ, CZAPKĘ, SZALIK I RĘKAWICZKI.'],
    ['{name}', 'JESTEM CIEPŁO UBRANA. MRÓZ MI NIESTRASZNY!'],
  ],
  mamaSnow: [['MAMA', 'UBIERZ SIĘ CIEPŁO, ZANIM WYJDZIESZ NA ŚNIEG!']],
  danielaClothes: [
    ['CIOCIA DANIELA', 'IDZIESZ NA ŚNIEG? WEŹ ZAPASOWE RZECZY WIKTORII.'],
    ['CIOCIA DANIELA', 'CZAPKA JEST W JEJ POKOJU, RĘKAWICZKI W ŁAZIENCE, A SZALIK NA PIĘTRZE.'],
  ],
  danielaDress: [['CIOCIA DANIELA', 'MASZ JUŻ CZAPKĘ, SZALIK I RĘKAWICZKI WIKTORII. UBIERZ SIĘ PRZY DRZWIACH W HOLU!']],
  danielaSnow: [['CIOCIA DANIELA', 'BAWCIE SIĘ DOBRZE NA ŚNIEGU! A POTEM KOLACJA.']],
  // Bitwa na śnieżki w ogrodzie: śnieżki lepi się z zasp, trzeba trafić w każdego (XMAS.snow w maps.js).
  snowPile: [['', 'ZASPA ŚNIEGU. BIAŁA I PUSZYSTA!']],
  snowFull: [['', 'MASZ JUŻ PEŁNE RĘCE ŚNIEŻEK. RZUĆ NIMI!']],
  wiktoriaSnow: [['WIKTORIA', 'ULEP ŚNIEŻKĘ Z ZASPY I RZUĆ WE MNIE. NIE TRAFISZ!']],
  ernestSnow: [['WUJEK ERNEST', 'ŚNIEŻKI LEPI SIĘ Z ZASP. PODEJDŹ DO KUPKI ŚNIEGU!']],
  tataWSnow: [['TATA', 'NAJPIERW ULEP ŚNIEŻKĘ, {name}. ZASPY SĄ W OGRODZIE.']],
  wiktoriaHit: [
    ['WIKTORIA', 'AJ! HA, HA, HA! TRAFIŁAŚ MNIE!'],
    ['WIKTORIA', 'A MASZ ODE MNIE! PAC!'],
  ],
  ernestHit: [
    ['WUJEK ERNEST', 'OJ! ŚNIEG ZA KOŁNIERZEM! HO, HO!'],
    ['WUJEK ERNEST', 'MOJA KOLEJ! PAC!'],
  ],
  tataWHit: [
    ['TATA', 'HA, HA! PROSTO W CZAPKĘ!'],
    ['TATA', 'ŁAP TĘ! PAC!'],
  ],
  snowAgain: [['', 'PAC, PAC! ALE BITWA! TRAF TEŻ KOGOŚ INNEGO.']],
  snowDone: [
    ['', 'WSZYSCY SĄ CALI W ŚNIEGU I ŚMIEJĄ SIĘ GŁOŚNO.'],
    ['WUJEK ERNEST', 'WYGRAŁAŚ BITWĘ NA ŚNIEŻKI! ZA TO DOSTAJESZ GWIAZDKĘ!'],
    ['', 'ROBI SIĘ CIEMNO…'],
    ['WIKTORIA', 'PATRZCIE! NA NIEBIE ŚWIECI PIERWSZA GWIAZDKA!'],
    ['CIOCIA DANIELA WOŁA Z DOMU', 'WIGILIJNA KOLACJA GOTOWA! WSZYSCY DO STOŁU!'],
  ],
  // Wigilijna kolacja: opłatek, barszcz z uszkami i pierogi, a potem prezenty pod choinką.
  tableWait: [
    ['', 'STÓŁ NAKRYTY BIAŁYM OBRUSEM. NA KOŃCU STOŁU JEST DODATKOWE NAKRYCIE – DLA NIESPODZIEWANEGO GOŚCIA.'],
    ['', 'KOLACJA ZACZNIE SIĘ, KIEDY NA NIEBIE ZAŚWIECI PIERWSZA GWIAZDKA.'],
  ],
  supperStart: [
    ['', 'SIADASZ NA WOLNYM KRZEŚLE, RAZEM Z CAŁĄ RODZINĄ.'],
    ['WUJEK ERNEST', 'NAJPIERW PODZIELMY SIĘ OPŁATKIEM.'],
    ['', 'ŁAMIESZ SIĘ OPŁATKIEM Z MAMĄ, TATĄ, CIOCIĄ, WUJKIEM I WIKTORIĄ.'],
    ['MAMA', 'WESOŁYCH ŚWIĄT, CÓRECZKO! DUŻO ZDROWIA I UŚMIECHU!'],
    ['{name}', 'WESOŁYCH ŚWIĄT!'],
  ],
  supperDone: [
    ['', 'MNIAM! BARSZCZ Z USZKAMI I PIEROGI. WSZYSTKO PYSZNE!'],
    ['CIOCIA DANIELA', 'ALE ŁADNIE ZJADŁAŚ! ZA TO DOSTAJESZ GWIAZDKĘ.'],
    ['WIKTORIA', 'PATRZ, {name}! POD CHOINKĄ SĄ PREZENTY!'],
    ['', 'WSZYSCY ROZPAKOWUJĄ PREZENTY. ALE RADOŚĆ!'],
    ['MAMA', 'ROBI SIĘ PÓŹNO. CZAS WRACAĆ DO DOMU.'],
    ['TATA', 'CZEKAMY PRZY OPELKU. UBIERZ SIĘ CIEPŁO, {name}!'],
  ],
  supperAfter: [['', 'PUSTE TALERZE. WIGILIJNA KOLACJA BYŁA PYSZNA!']],
  wiktoriaSupper: [['WIKTORIA', 'CHODŹ DO STOŁU, {name}! WOLNE KRZESŁO JEST DLA CIEBIE.']],
  ernestSupper: [['WUJEK ERNEST', 'SIADAJ, {name}! ZARAZ PODZIELIMY SIĘ OPŁATKIEM.']],
  danielaSupper: [['CIOCIA DANIELA', 'BARSZCZ JUŻ PARUJE. SIADAJ DO STOŁU!']],
  mamaSupper: [['MAMA', 'USIĄDŹ Z NAMI, KOCHANIE. TWOJE KRZESŁO JEST MIĘDZY WUJKIEM A CIOCIĄ.']],
  tataSupper: [['TATA', 'ALE PACHNIE! SIADAJ, {name}!']],
  wiktoriaBye: [['WIKTORIA', 'WESOŁYCH ŚWIĄT, {name}! PRZYJEDŹ DO NAS ZNOWU!']],
  ernestBye: [['WUJEK ERNEST', 'WESOŁYCH ŚWIĄT! UWAŻAJCIE NA DRODZE!']],
  danielaBye: [['CIOCIA DANIELA', 'PA, PA, KOCHANIE! WESOŁYCH ŚWIĄT!']],
  mamaXmasCar: [['MAMA', 'WSIADAJ DO OPELKA, KOCHANIE. WRACAMY DO DOMU!']],
  tataXmasCar: [['TATA', 'ALE BYŁA WIGILIA! WSIADAJ, JEDZIEMY.']],
  // U wujka Ernesta (kafelki z TOUCH w maps.js)
  wujekHouse: [['', 'DOM WUJKA ERNESTA, CIOCI DANIELI I WIKTORII. BIAŁY, Z CIEMNYM DACHEM.']],
  neighborHouse: [['', 'BIAŁY BUDYNEK OBOK. NA PŁASKIM DACHU LEŻY ŚNIEG.']],
  gate: [['', 'CIEMNA FURTKA. OBOK JEST SZEROKI PODJAZD DLA AUT.']],
  concreteFence: [['', 'BETONOWY PŁOT Z OKRĄGŁYMI DZIURKAMI. ZA NIM JEST OGRÓD.']],
  powerBox: [['', 'BIAŁA SKRZYNKA. W ŚRODKU JEST PRĄD. NIE DOTYKAMY!']],
  snowman: [['', 'BAŁWAN Z MARCHEWKOWYM NOSEM. NA GŁOWIE MA GARNEK!']],
  snowSpruce: [['', 'ŚWIERK PRZYKRYTY ŚNIEGIEM. WYGLĄDA JAK Z BAJKI!']],
  wersalka: [['', 'DUŻA WERSALKA. ZMIEŚCI SIĘ NA NIEJ CAŁA RODZINA!']],
  tvXmas: [['', 'TELEWIZOR. LECI BAJKA O ŚWIĘTYM MIKOŁAJU I JEGO SANIACH!']],
  fridgeXmas: [['', 'LODÓWKA PEŁNA PYSZNOŚCI NA WIGILIĘ.']],
  kitchenSink: [['', 'ZLEW I KRAN. TU MYJE SIĘ GARNKI PO GOTOWANIU.']],
  wikiBed: [['', 'ŁÓŻKO WIKTORII. NA PODUSZCE ŚPI PLUSZOWY JEDNOROŻEC.']],
  wardrobeW: [['', 'SZAFA PEŁNA UBRAŃ.']],
  pouf: [['', 'MIĘCIUTKA PUFA. HOP! SIADASZ NA NIEJ.']],
  komoda: [['', 'KOMODA W HOLU. STOI NA NIEJ ŚWIĄTECZNY STROIK ZE ŚWIECZKĄ.']],
  bike: [['', 'ROWEREK DO ĆWICZEŃ. KRĘCISZ PEDAŁAMI: RAZ, DWA, RAZ, DWA!']],
  dumbbells: [['', 'HANTLE WUJKA ERNESTA. OJ, ALE CIĘŻKIE!']],
  wujekBed: [['', 'DUŻE ŁÓŻKO WUJKA ERNESTA I CIOCI DANIELI.']],

  // Zakupy w Aldiku (po kwiatkach)
  mamaShop: [
    ['MAMA', '{name}, MAM JESZCZE JEDNĄ PROŚBĘ.'],
    ['MAMA', 'KUP W SKLEPIE ALDIK BANANY I MLEKO.'],
    ['MAMA', 'SKLEP JEST NA LEWO, NA KOŃCU ULICY. TU MASZ MONETĘ!'],
  ],
  mamaShopWait: [['MAMA', 'PAMIĘTASZ? BANANY I MLEKO Z ALDIKA. SKLEP JEST NA LEWO.']],
  mamaShopDone: [
    ['MAMA', 'BANANY I MLEKO! JESTEŚ WIELKĄ POMOCNICĄ.'],
    ['MAMA', 'ZA ZAKUPY DOSTAJESZ GWIAZDKĘ!'],
  ],
  // Wieczorna kąpiel (po zakupach): wanna albo prysznic, a potem własny żółty ręcznik.
  mamaWash: [
    ['MAMA', 'OJEJ, {name}! PO CAŁYM DNIU PRZYGÓD JESTEŚ CAŁA BRUDNA.'],
    ['MAMA', 'CZAS NA KĄPIEL! WSKOCZ DO WANNY ALBO POD PRYSZNIC. ŁAZIENKA JEST TUŻ OBOK.'],
    ['MAMA', 'A POTEM WYTRZYJ SIĘ SWOIM ŻÓŁTYM RĘCZNIKIEM.'],
  ],
  mamaWashWait: [['MAMA', 'MARSZ DO ŁAZIENKI! WANNA I PRYSZNIC JUŻ CZEKAJĄ.']],
  mamaWashWet: [['MAMA', 'KAPIE Z CIEBIE WODA! WYTRZYJ SIĘ SWOIM ŻÓŁTYM RĘCZNIKIEM.']],
  mamaWashDone: [
    ['MAMA', 'JAKA CZYSTA I PACHNĄCA CÓRECZKA!'],
    ['MAMA', 'ZA KĄPIEL DOSTAJESZ GWIAZDKĘ!'],
  ],
  // Helenka wykąpała się sama, zanim mama o to poprosiła
  mamaWashClean: [
    ['MAMA', 'OJEJ, JUŻ JESTEŚ WYKĄPANA? SAMA?'],
    ['MAMA', 'JAKA CZYSTA I PACHNĄCA CÓRECZKA!'],
    ['MAMA', 'ZA KĄPIEL DOSTAJESZ GWIAZDKĘ!'],
  ],
  kasaHello: [['PANI KASJERKA', 'DZIEŃ DOBRY! ZAPRASZAMY NA ZAKUPY.']],
  kasaNeed: [
    ['PANI KASJERKA', 'DZIEŃ DOBRY! CZEGO SZUKASZ?'],
    ['PANI KASJERKA', 'BANANY SĄ W KOSZU Z OBRAZKIEM BANANA, A MLEKO W LODÓWCE Z OBRAZKIEM MLEKA.'],
  ],
  kasaPay: [
    ['PANI KASJERKA', 'BANANY I MLEKO. TO BĘDZIE JEDNA MONETA.'],
    ['', 'PŁACISZ MONETĄ. PIK! PANI KASJERKA PAKUJE ZAKUPY DO SIATKI.'],
    ['PANI KASJERKA', 'DZIĘKUJĘ! DO WIDZENIA!'],
  ],
  kasaAfter: [['PANI KASJERKA', 'DO WIDZENIA, {name}! POZDRÓW MAMĘ.']],
  kasaOreo: [
    ['PANI KASJERKA', 'KUPON NA CIASTKA REOREO? PROSZĘ BARDZO!'],
    ['', 'DOSTAJESZ CAŁĄ PACZKĘ CIASTEK REOREO!'],
    ['PANI KASJERKA', 'PODZIEL SIĘ NIMI Z DZIEĆMI. ZOBACZYSZ, JAK SIĘ UCIESZĄ!'],
  ],

  // Pani z Aldika – ruda sprzedawczyni. Prosi o odłożenie towaru na regały.
  aldiStart: [
    ['PANI Z ALDIKA', 'CZEŚĆ, {name}! JAK DOBRZE CIĘ WIDZIEĆ!'],
    ['PANI Z ALDIKA', 'OJEJ, MAM KŁOPOT. KTOŚ POROZRZUCAŁ TOWAR PO CAŁYM SKLEPIE.'],
    ['PANI Z ALDIKA', 'ZNAJDŹ {shelves} PRODUKTÓW I ZANIEŚ JE NA WŁAŚCIWE REGAŁY.'],
    ['PANI Z ALDIKA', 'NA KAŻDYM REGALE JEST TABLICZKA. OBRAZEK POKAZUJE, CO TAM PASUJE.'],
  ],
  aldiProgress: [['PANI Z ALDIKA', 'ODŁOŻYŁAŚ JUŻ {shelved} Z {shelves}. SZUKAJ DALEJ!']],
  aldiDone: [
    ['PANI Z ALDIKA', 'WSZYSTKO JEST NA SWOIM MIEJSCU!'],
    ['PANI Z ALDIKA', 'BRAWO, {name}! JESTEŚ NAJLEPSZĄ POMOCNICĄ W CAŁYM SKLEPIE!'],
    ['PANI Z ALDIKA', 'CHODŹ TU DO MNIE!'],
  ],
  aldiHug: [
    ['', 'PANI Z ALDIKA BIERZE CIĘ NA RĘCE. HOP! ALE WYSOKO!'],
    ['', 'PANI MOCNO CIĘ PRZYTULA.'],
    ['PANI Z ALDIKA', 'MAM DLA CIEBIE PREZENT. TO KUPON NA CIASTKA REOREO!'],
    ['PANI Z ALDIKA', 'WYMIEŃ GO PRZY KASIE U PANI KASJERKI.'],
    ['PANI Z ALDIKA', 'CIASTKA NAJLEPIEJ SMAKUJĄ, GDY SIĘ NIMI DZIELISZ. POCZĘSTUJ DZIECI!'],
  ],
  aldiCoupon: [['PANI Z ALDIKA', 'KUPON WYMIENISZ PRZY KASIE. PANI KASJERKA JUŻ CZEKA!']],
  aldiAfter: [['PANI Z ALDIKA', 'DZIĘKUJĘ ZA POMOC, {name}! WPADAJ DO NAS CZĘSTO.']],

  // Regały z tabliczkami (SHELVES w js/data/items.js)
  shelfEmpty: [['', 'REGAŁ „{dept}”. PÓŁKI SĄ PUSTE.']],
  shelfWrong: [['', 'TO REGAŁ „{dept}”. PASUJE TU {item}.']],
  shelfPut: [['', 'PIK! {item} LEŻY JUŻ NA REGALE „{dept}”. ({shelved}/{shelves})']],
  shelfFull: [['', 'REGAŁ „{dept}”. {item} JUŻ TU LEŻY. ŁADNIE!']],
  shelfAll: [['', 'WSZYSTKO NA SWOIM MIEJSCU! WRÓĆ DO PANI Z ALDIKA.']],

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
    ['GARGAMEL', 'IDŹ CHODNIKIEM W PRAWO, TO DOJDZIESZ NA PLAC ZABAW!'],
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
  // Dzieci i ciastka Reoreo (KIDS w js/data/items.js)
  zuziaWant: [['ZUZIA', 'MNIAM… CHCIAŁABYM CIASTKO REOREO. PODOBNO MOŻNA JE DOSTAĆ W ALDIKU.']],
  zuziaOreo: [
    ['', 'DZIELISZ SIĘ Z ZUZIĄ CIASTKIEM REOREO. CHRUP!'],
    ['ZUZIA', 'PYSZNE! DZIĘKUJĘ, {name}! LUBIĘ CIĘ CORAZ BARDZIEJ.'],
  ],
  zuziaGift: [
    ['', 'DZIELISZ SIĘ Z ZUZIĄ CIASTKIEM REOREO. CHRUP, CHRUP!'],
    ['ZUZIA', 'JESTEŚ MOJĄ NAJLEPSZĄ PRZYJACIÓŁKĄ!'],
    ['ZUZIA', 'MAM DLA CIEBIE PREZENT. TO SZKIEŁKO DO TELESKOPU. ZNALAZŁAM JE W PIASKU.'],
    ['', 'DOSTAJESZ SZKIEŁKO! BEZ NIEGO TELESKOP NIC NIE POKAŻE.'],
  ],
  zuziaFriend: [['ZUZIA', 'HURA, {name}! JESTEŚMY NAJLEPSZYMI PRZYJACIÓŁKAMI!']],

  maciusStart: [
    ['MACIUŚ', 'CZEŚĆ! JESTEM MACIUŚ. RZUCAM KAMYCZKI DO STAWU. PLUM!'],
    ['MACIUŚ', 'WIECZOREM OGLĄDAM GWIAZDY. MAM NAWET MAPĘ NIEBA!'],
    ['MACIUŚ', 'MNIAM… ALE BYM ZJADŁ CIASTKO REOREO.'],
  ],
  maciusWant: [['MACIUŚ', 'UWIELBIAM CIASTKA REOREO! PODOBNO MOŻNA JE DOSTAĆ W ALDIKU.']],
  maciusOreo: [
    ['', 'DZIELISZ SIĘ Z MACIUSIEM CIASTKIEM REOREO. CHRUP!'],
    ['MACIUŚ', 'DZIĘKI, {name}! JESTEŚ SUPER KOLEŻANKĄ.'],
  ],
  maciusGift: [
    ['', 'DZIELISZ SIĘ Z MACIUSIEM CIASTKIEM REOREO. CHRUP, CHRUP!'],
    ['MACIUŚ', 'JESTEŚ MOJĄ NAJLEPSZĄ PRZYJACIÓŁKĄ!'],
    ['MACIUŚ', 'MASZ, TO MOJA MAPA NIEBA. POKAŻE CI, GDZIE SZUKAĆ GWIAZD.'],
    ['', 'DOSTAJESZ MAPĘ NIEBA! PRZYDA SIĘ DO TELESKOPU.'],
  ],
  maciusFriend: [['MACIUŚ', 'CZEŚĆ, {name}! POPATRZYMY KIEDYŚ RAZEM NA GWIAZDY?']],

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
  // Wanna i prysznic (WASH w maps.js)
  bathDone: [
    ['', 'CHLUP! SIEDZISZ W WANNIE PEŁNEJ PIANY.'],
    ['', 'MYJESZ BUZIĘ, RĄCZKI I WŁOSY. CZYŚCIUTKO!'],
  ],
  showerDone: [
    ['', 'SZSZSZ! Z PRYSZNICA LECI CIEPŁA WODA.'],
    ['', 'MYJESZ BUZIĘ, RĄCZKI I WŁOSY. CZYŚCIUTKO!'],
  ],
  washWet: [['', 'JESTEŚ CAŁA MOKRA. WYTRZYJ SIĘ SWOIM ŻÓŁTYM RĘCZNIKIEM!']],
  washAgain: [['', 'NAJPIERW SIĘ WYTRZYJ. TWÓJ ŻÓŁTY RĘCZNIK WISI NA ŚCIANIE.']],
  // Ręczniki na wieszakach (TOWELS w js/data/items.js)
  towelMine: [['', 'TWÓJ {color} RĘCZNIK. MIĘCIUTKI!']],
  towelOther: [['', '{color} RĘCZNIK {owner}.']],
  towelWrong: [
    ['', 'TO {color} RĘCZNIK {owner}.'],
    ['', 'TWÓJ RĘCZNIK JEST ŻÓŁTY!'],
  ],
  towelDry: [['', 'WYCIERASZ SIĘ SWOIM ŻÓŁTYM RĘCZNIKIEM. SUCHUTKO!']],
  towelBack: [['', 'CZYSTA I SUCHA! POKAŻ SIĘ MAMIE.']],
  towelTeeth: [['', 'TERAZ UMYJ ZĄBKI. SZCZOTECZKA STOI PRZY UMYWALCE.']],
  // Mycie zębów przy umywalce (w nocy, przed snem)
  teethDone: [
    ['', 'SZORU, SZORU! MYJESZ ZĄBKI NA GÓRZE I NA DOLE.'],
    ['', 'PŁUCZESZ BUZIĘ WODĄ. ZĄBKI LŚNIĄ JAK GWIAZDKI!'],
  ],
  teethBath: [['', 'TERAZ CZAS NA KĄPIEL. WSKOCZ DO WANNY ALBO POD PRYSZNIC!']],
  teethBed: [['', 'CZYSTA I PACHNĄCA! TERAZ DO ŁÓŻECZKA.']],
  teethAgain: [['', 'ZĄBKI SĄ JUŻ UMYTE. LŚNIĄ JAK GWIAZDKI!']],

  toilet: [['', 'SZUUU! WODA SPŁUKANA. TERAZ UMYJ RĄCZKI!']],
  sink: [['', 'MYJESZ RĄCZKI NIEBIESKIM MYDEŁKIEM. CZYŚCIUTKO!']],
  stove: [['', 'NA KUCHENCE GOTUJE SIĘ OBIAD. UWAGA, GORĄCE!']],
  flowerPot: [['', 'RÓŻOWY KWIATEK W DONICZCE. MAMA BARDZO LUBI KWIATKI.']],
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

  // U babci Dorotki (kafelki z TOUCH w maps.js)
  blueFlowers: [['', 'NIEBIESKIE KWIATKI BABCI. ALE PIĘKNIE PACHNĄ!']],
  ulaDoor: [
    ['', 'TO DOMEK ULI. PUK, PUK!'],
    ['', 'NIKT NIE OTWIERA. ULI CHYBA NIE MA W DOMU.'],
  ],
  sofa: [['', 'MIĘKKA KANAPA BABCI. HOP! ALE SIĘ BUJA!']],
  tv: [['', 'TELEWIZOR. LECI BAJKA O RUDYM KOTKU!']],
  wardrobe: [['', 'SZAFA Z UBRANIAMI. WISZĄ TU SUKIENKI I SWETRY BABCI.']],
  babciaBed: [['', 'ZIELONE ŁÓŻKO Z MIĘCIUTKĄ KOŁDRĄ.']],
  jacket: [['', 'KURTKA WISI NA WIESZAKU.']],
  toybox: [['', 'SKRZYNIA Z ZABAWKAMI. SĄ TU KLOCKI I PIŁKI!']],
  dollhouse: [
    ['', 'DUŻY DOMEK DLA LALEK!'],
    ['', 'LALKI MAJĄ TU KUCHNIĘ, ŁAZIENKĘ, SYPIALNIĘ I SALON.'],
    ['', 'BAWISZ SIĘ LALKAMI. CZAS NA TORCIK!'],
  ],
  plant: [['', 'ZIELONY KWIATEK W DONICZCE. BABCIA PODLEWA GO CODZIENNIE.']],
  bathAway: [['', 'WANNA BABCI DOROTKI. KĄPIEL BĘDZIE WIECZOREM, W DOMU.']],

  // Przedszkole nr 14 (kafelki z TOUCH w maps.js)
  school: [['', 'PRZEDSZKOLE NR 14. KOLOROWE: POMARAŃCZOWE I ZIELONE!']],
  emblem: [['', 'GODŁO POLSKI: BIAŁY ORZEŁ W ZŁOTEJ KORONIE NA CZERWONYM TLE.']],
  schoolSign: [['', 'CZERWONA TABLICA. JEST NA NIEJ NAPIS: PRZEDSZKOLE NR 14.']],
  ramp: [['', 'PODJAZD Z CZARNĄ PORĘCZĄ. TĘDY WJEŻDŻA SIĘ WÓZKIEM.']],
  schoolFence: [['', 'NISKI METALOWY PŁOT. OTACZA CAŁE PRZEDSZKOLE RAZEM Z PLACEM ZABAW.']],
  spruce: [['', 'ZIELONY ŚWIERK. JEGO IGIEŁKI TROCHĘ KŁUJĄ!']],
  lockers: [['', 'SZAFKI W SZATNI. KAŻDA MA SWÓJ OBRAZEK, ŻEBY ŁATWO JĄ ZNALEŹĆ.']],
  bench: [['', 'SIADASZ NA ŁAWECZCE I ZMIENIASZ BUTY NA KAPCIE. GOTOWE!']],
  desk: [['', 'BIURKO PANI DYREKTOR. LEŻY NA NIM DUŻO WAŻNYCH PAPIERÓW.']],
  schoolPlant: [['', 'DUŻY ZIELONY KWIATEK. ROŚNIE CORAZ WIĘKSZY!']],
  artWall: [['', 'RYSUNKI DZIECI: SŁONECZKO I DOMEK. ALE KOLOROWO!']],
  board: [['', 'TABLICA Z RYSUNKAMI MALINEK. JEST TU JESZCZE WOLNE MIEJSCE.']],
  boardMine: [['', 'NA TABLICY WISI TWOJA MALINKA. JEST NAJPIĘKNIEJSZA!']],
  toyShelf: [['', 'PÓŁKA Z ZABAWKAMI: KLOCKI, PIŁKI, MISIE I AUTKA.']],

  // Aldik i sklep (kafelki z TOUCH w maps.js)
  carts: [['', 'WÓZKI NA ZAKUPY. STOJĄ GRZECZNIE W RZĘDZIE.']],
  car: [['', 'SAMOCHÓD NA PARKINGU. KTOŚ ROBI ZAKUPY.']],
  shelf: [['', 'PÓŁKA PEŁNA MAKARONU, PŁATKÓW I SŁOIKÓW.']],
  fridge: [['', 'LODÓWKA. BRRR, ALE ZIMNO! TU SĄ JOGURTY I SERKI.']],

  // Kosze z owocami i lodówka z mlekiem (STOCK w js/data/items.js); {stock} – nazwa towaru
  stockLook: [['', 'KOSZ: {stock}. ALE PYSZNIE WYGLĄDAJĄ!']],
  stockBefore: [['', '{stock}. MAMA NIE PROSIŁA JESZCZE O ZAKUPY.']],
  stockDone: [['', '{stock}. ZAKUPY DLA MAMY SĄ JUŻ ZROBIONE.']],
  stockHave: [['', '{stock} MASZ JUŻ W PLECAKU.']],
  stockTake: [['', 'WKŁADASZ DO PLECAKA: {stock}.']],
  stockAll: [['', 'MASZ JUŻ BANANY I MLEKO. ZAPŁAĆ PRZY KASIE!']],
  till: [['', 'KASA. TU SIĘ PŁACI ZA ZAKUPY.']],

  chestLocked: [['', 'STARA SKRZYNIA JEST ZAMKNIĘTA NA KŁÓDKĘ. POTRZEBNY JEST KLUCZ.']],
  chestEmpty: [['', 'SKRZYNIA JEST PUSTA. TELESKOP MASZ W PLECAKU.']],
  chestOpen: [
    ['', 'KLIK! SKRZYNIA SIĘ OTWIERA…'],
    ['', 'W ŚRODKU JEST PRAWDZIWY TELESKOP!'],
  ],
  chestNeedStars: [['', 'KIEDY ZBIERZESZ WSZYSTKIE GWIAZDKI ({stars}/{total}), SPÓJRZ PRZEZ TELESKOP W NIEBO!']],
  chestNeedGifts: [
    ['', 'ALE W TELESKOPIE BRAKUJE SZKIEŁKA. I JAK ZNALEŹĆ GWIAZDY BEZ MAPY NIEBA?'],
    ['', 'MOŻE POMOGĄ CI DZIECI? ZAPRZYJAŹNIJ SIĘ Z ZUZIĄ I MACIUSIEM.'],
  ],

  win: [
    ['', 'MASZ WSZYSTKIE GWIAZDKI, TELESKOP ZE SZKIEŁKIEM I MAPĘ NIEBA. ROBI SIĘ CIEMNO…'],
    ['', 'PATRZYSZ PRZEZ TELESKOP W NIEBO. TWOJE GWIAZDKI ŚWIECĄ TAM WSZYSTKIE RAZEM!'],
    ['', 'ZROBIŁO SIĘ PÓŹNO. CZAS WRACAĆ DO DOMU I POŁOŻYĆ SIĘ SPAĆ.'],
    ['', 'TWOJE ŁÓŻECZKO STOI W SYPIALNI, TAM GDZIE RANO SIĘ OBUDZIŁAŚ.'],
  ],
  // Łóżeczko Helenki w sypialni
  bedDay: [
    ['', 'TWOJE ŁÓŻECZKO Z KOŁDERKĄ W GWIAZDKI.'],
    ['', 'JESZCZE NIE CZAS SPAĆ. CZEKAJĄ NA CIEBIE PRZYGODY!'],
  ],
  bedBathFirst: [
    ['MAMA WOŁA Z GÓRY', 'NAJPIERW KĄPIEL, CÓRECZKO!'],
    ['', 'WANNA I PRYSZNIC SĄ W ŁAZIENCE NA GÓRZE.'],
  ],
  bedTeethFirst: [
    ['MAMA WOŁA Z GÓRY', 'A ZĄBKI UMYTE, CÓRECZKO?'],
    ['', 'SZCZOTECZKA STOI PRZY UMYWALCE W ŁAZIENCE NA GÓRZE.'],
  ],
  sleepStart: [
    ['', 'KŁADZIESZ SIĘ DO SWOJEGO ŁÓŻECZKA I PRZYKRYWASZ SIĘ KOŁDERKĄ.'],
    ['{name}', 'DOBRANOC! ALE TO BYŁ PIĘKNY DZIEŃ…'],
  ],
  ending: '{name} ZEBRAŁA WSZYSTKIE {total} GWIAZDEK, POJECHAŁA Z TATĄ DO PRZEDSZKOLA, NARYSOWAŁA MALINKĘ, UŚPIŁA MALUSZKI BABCI DOROTKI, POJECHAŁA Z RODZICAMI NAD MORZE, ZNALAZŁA MUSZELKI I BURSZTYN, ODDAŁA PIŁKĘ MAŁEJ DZIEWCZYNCE, KUPIŁA LODY DLA MAMY I TATY, POMOGŁA MAMIE, GACKOWI, ZUZI I PANI Z ALDIKA, ZROBIŁA ZAKUPY, POJECHAŁA OPELKIEM DO BABCI DOROTKI, ZBUDOWAŁA DOMEK Z PODUSZEK, ZJADŁA PYSZNY OBIAD, UBRAŁA CHOINKĘ U WUJKA ERNESTA, WYGRAŁA BITWĘ NA ŚNIEŻKI Z WIKTORIĄ, ZJADŁA WIGILIJNĄ KOLACJĘ, WYKĄPAŁA SIĘ, UMYŁA ZĄBKI, ZAPRZYJAŹNIŁA SIĘ Z GARGAMELEM, ZUZIĄ I MACIUSIEM I POPATRZYŁA PRZEZ TELESKOP W NIEBO. TERAZ ŚPI SŁODKO W SWOIM ŁÓŻECZKU I ŚNI O GWIAZDOZBIORZE, KTÓRY UŁOŻYŁ SIĘ Z JEJ GWIAZDEK. DOBRANOC, {name}!',
};

// Licznik gwiazdek: w panelu bocznym i w komunikacie po podniesieniu gwiazdki.
export const COUNTER = {
  stars: 'ZEBRANE: {stars} Z {total}',
  starToast: 'GWIAZDKA! ZEBRANE: {stars} Z {total}',
};

// Podpowiedź, gdzie leży jeszcze gwiazdka (mapa → tekst); do rozmów starsLeftMama i starsLeftTata.
export const STAR_HINT = {
  przedszkole: 'ZAJRZYJ JESZCZE NA PLAC ZABAW ZA PRZEDSZKOLEM.',
  przedszkoleParter: 'ZAJRZYJ JESZCZE NA PARTER, KOŁO SZATNI I SCHODÓW.',
  przedszkolePietro: 'ZAJRZYJ JESZCZE NA PIĘTRO, DO WSZYSTKICH SAL.',
  babcia: 'ZAJRZYJ JESZCZE DO OGRÓDKA I NA DRUGĄ STRONĘ ULICY.',
  babciaDom: 'ZAJRZYJ JESZCZE DO WSZYSTKICH POKOI W DOMU BABCI.',
  plazaParking: 'ZAJRZYJ JESZCZE DO LASU MIĘDZY SOSNAMI.',
  plaza: 'ZAJRZYJ JESZCZE NA PLAŻĘ I DO PŁYTKIEJ WODY PO OBU STRONACH MOLA.',
  wujek: 'ZAJRZYJ JESZCZE DO OGRODU, KOŁO ŚWIERKÓW.',
  wujekDom: 'ZAJRZYJ JESZCZE DO WSZYSTKICH POKOI NA PARTERZE.',
  wujekPietro: 'ZAJRZYJ JESZCZE NA PIĘTRO, DO SYPIALNI I ŁAZIENKI.',
};

// Krótkie komunikaty na ekranie (znikają same). road, sea i dune – ostrzeżenia z WARN w maps.js.
// dress i undress – ubieranie się i rozbieranie przy drzwiach u wujka Ernesta, snowball – lepienie śnieżki.
export const TOAST = {
  road: 'UWAGA, ULICA! PRZECHODŹ TYLKO PO PASACH.',
  sea: 'TAM JEST GŁĘBOKO! ZOSTAŃ NA PŁYCIŹNIE.',
  dune: 'NIE WCHODZIMY NA WYDMY! CHODŹ PO ŚCIEŻCE.',
  fort: 'W DOMKU Z PODUSZEK JEST NAJLEPIEJ!',
  dress: 'CIEPŁO UBRANA! MOŻESZ WYJŚĆ NA ŚNIEG.',
  undress: 'ZDEJMUJESZ CIEPŁE UBRANIA. W DOMU JEST CIEPLUTKO!',
  snowball: 'LEPISZ ŚNIEŻKĘ! W RĘKACH: {snowballs}',
};

// Napis na przycisku muzyki: mówi, co się stanie po kliknięciu.
export const MUSIC_BTN = { on: 'WYŁĄCZ MUZYKĘ', off: 'WŁĄCZ MUZYKĘ' };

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
  zakupy1: 'KUP W ALDIKU BANANY I MLEKO',
  zakupy2: 'ZANIEŚ ZAKUPY MAMIE',
  zakupy3: 'ZAKUPY DLA MAMY',
  mycie0: 'MAMA WOŁA CIĘ DO KUCHNI',
  mycie1: 'WYKĄP SIĘ W WANNIE ALBO POD PRYSZNICEM',
  myciePack: 'ZAWIEŚ PLECAK NA WIESZAKU W KORYTARZU',
  mycie2: 'WYTRZYJ SIĘ SWOIM ŻÓŁTYM RĘCZNIKIEM',
  mycie3: 'POKAŻ SIĘ MAMIE',
  mycie4: 'WIECZORNA KĄPIEL',
  aldi0: 'POMÓŻ ULUBIONEJ SPRZEDAWCZYNI Z ALDIKA',
  aldi1: 'ODŁÓŻ TOWAR NA REGAŁY W ALDIKU ({shelved}/{shelves})',
  aldiBack: 'WRÓĆ DO PANI Z ALDIKA',
  aldi2: 'WYMIEŃ KUPON NA REOREO PRZY KASIE',
  aldi3: 'POMÓŻ ULUBIONEJ SPRZEDAWCZYNI Z ALDIKA',
  kids: 'ZAPRZYJAŹNIJ SIĘ Z DZIEĆMI ({gifts}/{kids})',
  sleep: 'POŁÓŻ SIĘ SPAĆ W SWOIM ŁÓŻECZKU',
  sleepPack: 'ZAWIEŚ PLECAK NA WIESZAKU I IDŹ SPAĆ',
  nightBath: 'WYKĄP SIĘ PRZED SNEM',
  nightTeeth: 'UMYJ ZĄBKI PRZY UMYWALCE NA GÓRZE',
  babcia0: 'ODBIERZ TELEFON W KORYTARZU',
  babcia1: 'JEDŹ OPELKIEM DO BABCI DOROTKI',
  babcia2: 'PRZYWITAJ SIĘ Z BABCIĄ DOROTKĄ',
  babcia3: 'ZBUDUJ DOMEK Z PODUSZEK ({fort}/{fortneed})',
  babcia4: 'ZJEDZ OBIAD U BABCI DOROTKI',
  babcia5: 'WRÓĆ OPELKIEM DO DOMU',
  babcia6: 'OBIAD U BABCI DOROTKI',
  kidsOreo: 'PODZIEL SIĘ REOREO Z DZIEĆMI ({gifts}/{kids})',
  przedszkole0: 'JEDŹ Z TATĄ OPELKIEM DO PRZEDSZKOLA',
  przedszkole1: 'TATA ODPROWADZA CIĘ DO PRZEDSZKOLA',
  przedszkole2: 'ZOSTAŃ W PRZEDSZKOLU, AŻ PRZYJDZIE MAMA',
  przedszkole3: 'MAMA CZEKA NA CIEBIE W SZATNI',
  przedszkole4: 'WRÓĆ Z MAMĄ OPELKIEM DO DOMU',
  przedszkole5: 'PRZEDSZKOLE NR 14',
  malinki0: 'IDŹ DO SALI MALINEK (SCHODY PO LEWEJ)',
  malinki1: 'ZNAJDŹ KREDKI DLA PANI JOANNY ({crayons}/{crayonneed})',
  malinkiBack: 'ZANIEŚ KREDKI PANI JOANNIE',
  malinki2: 'NARYSUJ MALINKĘ PRZY STOLIKU',
  malinki3: 'ZANIEŚ RYSUNEK PANI AGNIESZCE',
  malinki4: 'RYSUNEK DLA PANI JOANNY I PANI AGNIESZKI',
  maluszki0: 'ODWIEDŹ BABCIĘ DOROTKĘ (SCHODY PO PRAWEJ)',
  maluszki1: 'DAJ MALUSZKOM PRZYTULANKI ({naps}/{plushneed})',
  maluszkiBack: 'WRÓĆ DO BABCI DOROTKI',
  maluszki2: 'MALUSZKI BABCI DOROTKI ŚPIĄ',
  plaza1: 'JEDŹ OPELKIEM NAD MORZE',
  plaza2: 'DZIEŃ NAD MORZEM',
  plaza3: 'WRÓĆ OPELKIEM DO DOMU (PARKING ZA LASEM)',
  plaza4: 'WYCIECZKA NAD MORZE',
  muszelki0: 'ZNAJDŹ MAMĘ I TATĘ NA PLAŻY',
  muszelki1: 'ZNAJDŹ MUSZELKI DLA MAMY ({shells}/{shellneed})',
  muszelkiBack: 'ZANIEŚ MUSZELKI MAMIE',
  muszelki2: 'MUSZELKI DLA MAMY',
  bursztyn1: 'ZNAJDŹ BURSZTYN NA PŁYCIŹNIE',
  bursztynBack: 'ZANIEŚ BURSZTYN MAMIE',
  bursztyn2: 'BURSZTYN DLA MAMY',
  pilka1: 'ZNAJDŹ PIŁKĘ MAŁEJ DZIEWCZYNKI',
  pilkaBack: 'ODDAJ PIŁKĘ DZIEWCZYNCE',
  pilka2: 'PIŁKA PLAŻOWA DZIEWCZYNKI',
  lody0: 'KUP {iceneed} LODY W BUDCE NA MOLO',
  lody1: 'ZANIEŚ LODY MAMIE I TACIE',
  lody2: 'LODY NA RĘCZNIKU Z MAMĄ I TATĄ',
  wiktoria1: 'JEDŹ OPELKIEM NA WIGILIĘ DO WUJKA ERNESTA',
  wiktoria5: 'WRÓĆ OPELKIEM DO DOMU',
  wiktoria6: 'WIGILIA U WUJKA ERNESTA',
  choinka0: 'PRZYWITAJ SIĘ Z WIKTORIĄ',
  choinka1: 'ZNAJDŹ BOMBKI NA CHOINKĘ ({baubles}/{treeneed})',
  choinkaBack: 'POWIEŚ BOMBKI NA CHOINCE (STOI W SALONIE)',
  choinka2: 'UBRANA CHOINKA',
  clothes: 'ZNAJDŹ CZAPKĘ, SZALIK I RĘKAWICZKI ({clothes}/{clothesneed})',
  clothesGo: 'IDŹ DO DRZWI W HOLU I UBIERZ SIĘ CIEPŁO',
  clothesDone: 'CIEPŁE UBRANIA',
  sniezki1: 'TRAF ŚNIEŻKĄ WIKTORIĘ, WUJKA I TATĘ ({hits}/{hitneed})',
  sniezki2: 'BITWA NA ŚNIEŻKI',
  kolacja0: 'USIĄDŹ DO WIGILIJNEJ KOLACJI',
  kolacja1: 'WIGILIJNA KOLACJA',
};

export function fill(text, vars) {
  return text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
export function lines(key, vars) {
  return T[key].map(([who, txt]) => [fill(who, vars), fill(txt, vars)]);
}
