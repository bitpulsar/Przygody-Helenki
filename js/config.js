// Ustawienia ogólne gry.
export const TS = 16;          // rozmiar kafelka w pikselach
export const VW = 14;          // szerokość widoku (w kafelkach)
export const VH = 10;          // wysokość widoku (w kafelkach)
export const SPEED = 6;        // prędkość chodzenia (kafelki na sekundę)
export const GET_TIME = 1.6;   // ile sekund Helenka trzyma znalezioną gwiazdkę nad głową
export const WEAR_TIME = 2.4;  // ile sekund trwa zakładanie plecaka
// Części zakładania plecaka – od którego ułamka WEAR_TIME się zaczynają:
// najpierw Helenka sięga do wieszaka, potem plecak zjeżdża (down) na plecy (back),
// Helenka poprawia szelki, odwraca się (turn) i podskakuje z radości (hop).
export const WEAR = { down: 0.15, back: 0.32, turn: 0.56, hop: 0.66 };
export const HANG_TIME = 1.8;  // ile sekund trwa odwieszanie plecaka na wieszak (przed kąpielą)
// Części odwieszania plecaka: Helenka zsuwa szelki, od `lift` unosi plecak na palcach,
// w `hook` zawiesza go na haczyku, a od `turn` stoi już przodem do nas.
export const HANG = { lift: 0.3, hook: 0.62, turn: 0.8 };
export const DAD_SPEED = 3;    // tata idzie wolniej niż Helenka (kafelki na sekundę) – dopiero wstał
export const WASH_TIME = 3.2;  // ile sekund trwa kąpiel w wannie albo pod prysznicem
export const DRY_TIME = 1.6;   // ile sekund Helenka wyciera się ręcznikiem
export const BRUSH_TIME = 3.2; // ile sekund Helenka myje zęby przy umywalce (przed snem)
// Części mycia zębów: od `rinse` Helenka płucze buzię i jej ząbki lśnią.
export const BRUSH = { rinse: 0.82 };
export const SLEEP_TIME = 4.5; // ile sekund Helenka zasypia, zanim pojawi się ekran końcowy (albo nowy dzień)
export const RING_EVERY = 4;   // co ile sekund dzwoni telefon w korytarzu (dopóki Helenka go nie odbierze)
export const DRIVE_TIME = 2.4; // ile sekund Opelek odjeżdża (i tyle samo przyjeżdża na miejsce)
export const FORT_TIME = 2.8;  // ile sekund Helenka siedzi w domku z poduszek
export const LUNCH_TIME = 4;   // ile sekund Helenka je obiad u babci
export const DRAW_TIME = 3.6;  // ile sekund Helenka rysuje malinkę w przedszkolu
export const PICNIC_TIME = 7;  // ile sekund trwa jedzenie lodów na ręczniku nad morzem
// Części pikniku: do `unroll` mama rozwija ręcznik, od `sit` wszyscy siedzą na nim i jedzą lody,
// a od `done` lody są zjedzone i nad ręcznikiem lecą serduszka.
export const PICNIC = { unroll: 0.24, sit: 0.3, done: 0.9 };
// Wigilia u wujka Ernesta:
export const DRESS_TIME = 2.4; // ile sekund Helenka ubiera się ciepło przy drzwiach (przed wyjściem na śnieg)
// Części ubierania: od `cap` ma już czapkę, od `scarf` szalik, od `mitts` rękawiczki, a od `hop` podskakuje.
export const DRESS = { cap: 0.2, scarf: 0.45, mitts: 0.68, hop: 0.82 };
export const LIFT_TIME = 4.2;  // ile sekund tata trzyma Helenkę w górze przy choince
// Części podnoszenia: tata podnosi Helenkę, od `place` gwiazda leci z jej rąk na czubek choinki
// (lot trwa `fly` z LIFT_TIME), a potem zapalają się lampki.
export const LIFT = { place: 0.45, fly: 0.12 };
export const THROW_TIME = 1.8; // ile sekund trwa jedna wymiana śnieżek
// Części rzutu: do `hit` śnieżka leci, potem plask; od `back` leci śnieżka w Helenkę, a od `home` plask na niej.
export const THROW = { hit: 0.3, back: 0.5, home: 0.8 };
export const SUPPER_TIME = 4.5; // ile sekund trwa wigilijna kolacja
export const SAVE_KEY = 'przygody-helenki-wyglad';
export const MUSIC_KEY = 'przygody-helenki-muzyka'; // czy muzyka jest włączona
export const DEFAULT_NAME = 'HELENA';
