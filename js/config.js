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
export const WASH_TIME = 3.2;  // ile sekund trwa kąpiel w wannie albo pod prysznicem
export const DRY_TIME = 1.6;   // ile sekund Helenka wyciera się ręcznikiem
export const SLEEP_TIME = 4.5; // ile sekund Helenka zasypia, zanim pojawi się ekran końcowy
export const SAVE_KEY = 'przygody-helenki-wyglad';
export const MUSIC_KEY = 'przygody-helenki-muzyka'; // czy muzyka jest włączona
export const DEFAULT_NAME = 'HELENA';
