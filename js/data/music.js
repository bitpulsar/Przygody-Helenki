// MUZYKA W TLE. Pliki mp3 leżą w folderze muzyka/.
// Utwory: nazwa → plik.
export const TRACKS = {
  dom: 'muzyka/Pixel Adventure.mp3',
  osiedle: 'muzyka/Pixel Neighborhood.mp3',
};

// Który utwór gra na której mapie. Mapa, której tu nie ma, gra w ciszy.
// Dwie sąsiednie mapy z tym samym utworem: muzyka gra dalej bez przerwy.
export const MAP_MUSIC = {
  house: 'dom', pietro: 'dom', piwnica: 'dom',
  out: 'osiedle', plac: 'osiedle', aldi: 'osiedle', sklep: 'osiedle',
  babcia: 'osiedle', babciaDom: 'dom',
  przedszkole: 'osiedle', przedszkoleParter: 'dom', przedszkolePietro: 'dom',
  plazaParking: 'osiedle', plaza: 'osiedle',
  wujek: 'osiedle', wujekDom: 'dom', wujekPietro: 'dom',
};

// Głośność muzyki (0–1). Cichsza od efektów, żeby było słychać gwiazdki i rozmowy.
export const MUSIC_VOLUME = 0.25;
// Ile sekund trwa płynne wyciszenie przy zmianie utworu.
export const MUSIC_FADE = 0.8;
