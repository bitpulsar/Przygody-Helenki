# Przygody Helenki – notatki dla asystenta AI

- Gra przeglądarkowa: czysty HTML/CSS/JS, moduły ES, bez bundlera i bez zależności.
- Teksty dla dziecka po polsku, krótkie zdania. Bohaterka jest rodzaju żeńskiego ("znalazłaś").
- Cały tekst widoczny w grze jest pisany wielkimi literami drukowanymi, np. "ZNALAZŁAŚ KLUCZ!" (dialogi, nazwy przedmiotów, napisy, komunikaty).
- Dane (mapy, przedmioty, dialogi) są w `js/data/`, a logika w `js/*.js`. Nowe treści dodawaj w danych, nie w logice.
- Grafika powstaje w kodzie: szablony pikseli w `js/sprites.js`, kafelki w `js/tiles.js`. Kafelek ma 16×16 px.
- Wszystkie wiersze mapy muszą mieć równą długość. Przedmioty i postacie stawiaj na kafelkach, przez które da się przejść.
- Test lokalny: `npm start` → http://localhost:5500
