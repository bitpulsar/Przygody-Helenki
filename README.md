# Przygody Helenki

Pikselowa gra przygodowa dla Helenki. Bohaterka zbiera gwiazdki w domu, w parku i na placu zabaw,
jedzie z tatą Opelkiem do przedszkola nr 14 (rysuje malinkę dla pani Joanny i pani Agnieszki z grupy Malinki,
usypia maluszki babci Dorotki, a po południu odbiera ją mama),
jedzie z rodzicami Opelkiem nad morze (szuka muszelek i bursztynu, oddaje małej dziewczynce piłkę plażową,
kupuje w budce na molo lody dla siebie, mamy i taty i je je z nimi na ręczniku),
pomaga mamie, kotu Gackowi, Zuzi i ulubionej pani z Aldika, zaprzyjaźnia się z pieskiem,
częstuje dzieci ciastkami Reoreo, odbiera telefon od babci Dorotki i jedzie z rodzicami Opelkiem
na obiad do jej domu (tam buduje domek z poduszek i głaszcze rudego kotka Wicia), następnego dnia jedzie
na Wigilię do wujka Ernesta, cioci Danieli i kuzynki Wiktorii (ubiera choinkę, ubiera się ciepło, wygrywa bitwę
na śnieżki w ogrodzie i je z całą rodziną wigilijną kolację), na prośbę taty odwiesza plecak na wieszak, kąpie się w wannie albo pod prysznicem i przed snem myje zęby, bawi się na huśtawce, zjeżdżalni i karuzeli, otwiera skrzynię skarbów
patrzy przez teleskop w gwiazdy, a na koniec zasypia w swoim łóżeczku i śni o własnym gwiazdozbiorze.

Gra to czysty HTML, CSS i JavaScript (moduły ES). Nie trzeba niczego budować ani instalować bibliotek.

## Uruchomienie lokalnie

Moduły ES nie działają po otwarciu pliku dwuklikiem (`file://`), więc potrzebny jest mały serwer lokalny.

**Sposób 1: VS Code + Live Server (najprościej)**
1. Zainstaluj polecane rozszerzenie *Live Server* (VS Code samo je zaproponuje).
2. Kliknij prawym na `index.html` i wybierz **Open with Live Server**.

**Sposób 2: terminal (wymaga Node.js)**
```bash
npm start
```
Następnie otwórz http://localhost:5500.

**Sposób 3: Python**
```bash
python -m http.server 5500
```

Grę można też otworzyć na tablecie w tej samej sieci Wi-Fi pod adresem `http://<IP-komputera>:5500`.

## Publikacja na GitHub Pages

W repozytorium jest gotowy workflow `.github/workflows/pages.yml`.

1. Wypchnij kod na gałąź `main`.
2. Na GitHubie wejdź w **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Po każdym `git push` gra sama się opublikuje pod adresem `https://<login>.github.io/<nazwa-repo>/`.

## Struktura

```
index.html            – szkielet strony (ekran gry, pad, panel, okna)
css/style.css         – wygląd strony
muzyka/               – muzyka w tle (pliki mp3)
js/
  main.js             – start i pętla gry
  config.js           – rozmiar kafelka, widoku, prędkość
  state.js            – stan gry, zapis wyglądu postaci
  game.js             – ruch, zbieranie, drzwi
  story.js            – fabuła: rozmowy, zabawki, skrzynia, wygrana
  rides.js            – zabawki na placu: ruch i miejsce Helenki na nich
  render.js           – rysowanie klatki
  tiles.js            – grafika kafelków
  sprites.js          – grafika postaci i przedmiotów, opcje kreatora
  ui.js               – panel, dialogi, kreator, ekran końcowy
  input.js            – klawiatura i pad dotykowy
  audio.js            – dźwięki 8-bit
  music.js            – muzyka w tle: odtwarzanie, płynne przejścia, przycisk
  data/
    maps.js           – mapy, przejścia między nimi, start
    items.js          – przedmioty i postacie na mapach
    rides.js          – zabawki na placu zabaw (kafelek → zabawa)
    dialogs.js        – wszystkie teksty
    music.js          – który utwór gra na której mapie, głośność
```

## Jak rozbudować grę

- **Zmiana tekstów:** `js/data/dialogs.js`. Można używać m.in. `{name}`, `{stars}`, `{total}`, `{flowers}`, `{need}`,
  `{shells}`, `{shellneed}`, `{coins}`, `{iceneed}`, `{tree}`, `{treeneed}`, `{clothes}`, `{hits}`
  i `{snowballs}` (pełna lista na górze pliku).
- **Nowy przedmiot na mapie:** dopisz `['out', x, y, 'star']` w `js/data/items.js`. Licznik gwiazdek przelicza się sam.
- **Nowa mapa** (np. plac zabaw):
  1. Dopisz tablicę wierszy w `MAPS` (`js/data/maps.js`).
  2. Dodaj znak drzwi i dopisz dwa wpisy w `DOORS`: tam i z powrotem. Z `pack: true` przejście
     działa dopiero wtedy, gdy Helenka ma na plecach plecak z wieszaka w korytarzu. Gdy na mapie
     jest kilka takich samych przejść (np. dwie pary schodów), wskaż kafelki w `at: [[x, y], [x, y]]`.
  3. Jeśli używasz nowych kafelków, narysuj je w `js/tiles.js`. Te, przez które nie da się przejść, dopisz do `SOLID`.
- **Wyprawa do babci Dorotki:** telefon `!` stoi w korytarzu i dzwoni, dopóki Helenka go nie odbierze
  (co ile sekund: `RING_EVERY` w `config.js`). Do babci jedzie się Opelkiem: gdzie parkuje na każdej
  mapie, gdzie wysiada Helenka i dokąd jedzie – `OPELEK` w `js/data/maps.js` (tam też kolor auta).
  U babci trzeba zbudować domek z poduszek na dywanie (`FORT_NEED` i poduszki `pillow` w `items.js`)
  i zjeść obiad przy stole (`LUNCH` w `maps.js`). Po powrocie zapada noc: jeśli Helenka ma już wszystko,
  sen w łóżeczku kończy grę, a jeśli nie – zaczyna się nowy dzień i można dokończyć resztę zadań.
- **Przedszkole nr 14:** mapy `przedszkole` (budynek z placem zabaw za nim, płot dookoła),
  `przedszkoleParter` (szatnie, pokój pani dyrektor, dwie pary schodów) i `przedszkolePietro`
  (sale Świetlików, Malinek i maluszków babci Dorotki). Rano Opelek spod domu jedzie najpierw do przedszkola
  (`SCHOOL` w `js/data/maps.js`), a tata odprowadza Helenkę pod drzwi (kafelek `SCHOOL.door`) i odjeżdża.
  Zadania: kredki dla pani Joanny (`crayon` w `items.js`, ich liczba to `CRAYON_NEED`) → rysunek malinki
  przy stoliku `ÿ` → pani Agnieszka przypina go na tablicy `Ÿ`; przytulanki (`plush`, `PLUSH_NEED`)
  dla maluszków na leżaczkach `ù` w sali babci Dorotki (leżaczków musi być tyle, ile przytulanek).
  Po obu zadaniach do szatni przychodzi mama i razem wracają Opelkiem do domu. Postać z `school: [etapy]`
  w `NPCS` widać tylko na tych etapach wyprawy (`q.przedszkole`).
- **Gwiazdki w przedszkolu i u babci:** tam się nie wraca, więc Opelek nie odjedzie, dopóki leży tam
  gwiazdka (na mapie z autem albo połączonej z nią drzwiami). Mama albo tata podpowiadają wtedy, gdzie szukać:
  tekst dla każdej takiej mapy jest w `STAR_HINT` (`js/data/dialogs.js`). Nowa gwiazdka na nowej mapie
  przedszkola albo babci potrzebuje tam wpisu.
- **Wycieczka nad morze:** po powrocie z przedszkola mama zaprasza na wycieczkę. Opelek jedzie na mapę
  `plazaParking` (parking w lesie), skąd ścieżka prowadzi na mapę `plaza` (molo, budka z lodami `Ľ`, plaża,
  płycizna `ŵ` i głębokie morze `Ŵ`). Na wydmy `ş` i na głęboką wodę nie da się wejść – Helenka dostaje
  wtedy podpowiedź (`WARN` w `maps.js`, teksty w `TOAST` w `dialogs.js`). Za muszelki (`shell`, ich liczba
  to `SHELL_NEED`), bursztyn (`amber`) i piłkę dziewczynki (`beachball`) Helenka dostaje po monecie, a za
  `ICE_NEED` monet kupuje lody. Gdzie mama rozkłada ręcznik i kto na nim siedzi – `BEACH` w `maps.js`,
  czas pikniku – `PICNIC_TIME` i `PICNIC` w `config.js`. Postać z `beach: [etapy]` w `NPCS` widać tylko
  na tych etapach wycieczki (`q.plaza`), a z `ride: true` znika, gdy jedzie Opelkiem. Gwiazdki nad morzem
  też trzeba zebrać przed odjazdem (`STAR_HINT`).
- **Wigilia u wujka Ernesta:** pierwszego ranka po obiedzie u babci Dorotki mama zaprasza na Wigilię
  (`q.wiktoria`). Opelek jedzie na mapę `wujek` (dom z zewnątrz według zdjęć: biały, z grafitowym dachem,
  lampkami pod okapem i ogrodem w śniegu), a w środku są mapy `wujekDom` (parter według rysunku: salon
  z choinką `Č` i stołem `Ţ`, kuchnia, pokój Wiktorii, hol, łazienka i siłownia ze schodami) i `wujekPietro`
  (sypialnia i łazienka). Wszystko o Wigilii – mapy, choinka, stół, zaspy, wolne krzesło Helenki, kto podnosi
  ją do czubka choinki i w kogo trzeba trafić śnieżką – jest w `XMAS` w `maps.js`.
  Zadania po kolei: bombki (`bauble`, ich liczba to `BAUBLE_NEED`) na choinkę, potem tata podnosi Helenkę
  i ona zakłada gwiazdę na czubek; zapasowe rzeczy Wiktorii (`CLOTHES`: `hat`, `scarf`, `mittens`) – bez nich
  Helenka nie wyjdzie na mróz (drzwi z `warm: true` w `DOORS`; w domu drzwi z `undress: true` zdejmują ubrania);
  bitwa na śnieżki w ogrodzie: śnieżki lepi się z zasp `Ì` (najwyżej `SNOW_MAX` naraz) i trzeba trafić każdego
  z `XMAS.snow`; po pierwszej gwiazdce robi się wieczór i wszyscy siadają do wigilijnej kolacji, a potem
  Helenka z rodzicami wraca Opelkiem do domu (w nocy). Postać z `xmas: [etapy]` w `NPCS` widać tylko
  na tych etapach Wigilii, a z `sit: true` siedzi na krześle przy stole. Czasy animacji: `DRESS_TIME`,
  `LIFT_TIME`, `THROW_TIME` i `SUPPER_TIME` w `config.js`. Wygląd Wiktorii, wujka i cioci – `NPC_LOOK`
  w `sprites.js` (kolory czapek i szalików na dworze: `x` i `z` w ich palecie, domyślne w `WARM_PAL`).
- **Skrót do Wigilii:** adres gry z `?wigilia` na końcu (np. `http://localhost:5500/?wigilia` albo
  `https://bitpulsar.github.io/Przygody-Helenki/?wigilia`) zaczyna grę rano w dniu Wigilii: przedszkole, morze
  i obiad u babci są już zrobione (razem z gwiazdkami), a mama od razu zaprasza do wujka Ernesta.
  Zadania w domu i na osiedlu czekają jak na początku. Co jest wtedy zrobione – `SKIP_XMAS` w `maps.js`.
- **Wzrost postaci:** `tall` w `cfg` postaci w `NPC_LOOK` mówi, o ile pikseli jest wyższa od Helenki
  (ujemne: niższa). Tata ma `tall: 2`, wujek Ernest `1`, a Wiktoria `-1`; reszta jest wzrostu Helenki.
- **Ulica:** chodnik `ę`, jezdnia `-` i pasy `:`. Przez jezdnię przechodzi się tylko po pasach.
- **Przed snem:** w nocy łóżeczko wpuści Helenkę dopiero wtedy, gdy jest wykąpana i wytarta (`clean`)
  i ma umyte zęby (`teeth`). Kąpiel przestaje się liczyć po wyjściu na dwór (drzwi z `dirt: true`
  w `DOORS`) i rano, a zęby – rano. Zęby myje się w nocy przy umywalce `SINK` w łazience `WASH_MAP`
  (czas: `BRUSH_TIME` w `config.js`); w dzień przy umywalce myje się rączki.
- **Ręcznik w łazience:** dopisz znak w `TOWELS` (`js/data/items.js`), postaw go w ścianie nad łazienką
  i dopisz znak do `SOLID`. Tylko ręcznik z `mine: true` wyciera Helenkę po kąpieli.
- **Rzecz, która coś „mówi” po dotknięciu** (np. sedes, lustro): dopisz jej kafelek w `TOUCH` (`js/data/maps.js`) i tekst w `js/data/dialogs.js`.
- **Nowa postać:** wpis w `NPCS` (`items.js`), wygląd w `NPC_LOOK` / `ANIM` (`sprites.js`) i reakcja w `talk()` (`story.js`).
- **Nowa zabawka na placu zabaw:**
  1. Dopisz jej kafelek w `RIDES` (`js/data/rides.js`) i tekst o tej samej nazwie w `dialogs.js`.
  2. Postaw ją na mapie `plac` i dopisz znak do `SOLID` – do zabawek wchodzi się „wpadając” na nie.
  3. Stelaż (to, co stoi w miejscu) narysuj w `js/tiles.js`, a ruchome części i miejsce,
     w którym siedzi Helenka – w `js/rides.js` (`MOVE` i `POSE`).
- **Regał w sklepie Aldik** (zadanie pani z Aldika): dopisz znak w `SHELVES` (`js/data/items.js`),
  postaw go na mapie `sklep` jako 2 kafelki obok siebie, dopisz znak do `SOLID`, a produkt – do `ITEMS`,
  `NAMES` i `ITEM` (`js/sprites.js`).
- **Nowe dziecko do częstowania Reoreo:** wpis w `KIDS` (`items.js`) z prezentem, postać w `NPCS`,
  wygląd w `NPC_LOOK`, teksty `{id}Oreo`, `{id}Gift`, `{id}Want`, `{id}Friend` w `dialogs.js`
  i rozmowa w `talk()`. Paczka Reoreo i warunek wygranej przeliczają się same.
- **Nowy wygląd bohaterki** (np. kolor czy fryzura): `OPT` i `HAIRX` w `js/sprites.js`.
- **Muzyka:** wrzuć plik mp3 do folderu `muzyka/`, dopisz go w `TRACKS` (`js/data/music.js`)
  i przypisz do map w `MAP_MUSIC`. Tam też jest głośność (`MUSIC_VOLUME`). Muzyka rusza po kliknięciu
  „GOTOWE – GRAMY!” (przeglądarki nie grają dźwięku przed pierwszym kliknięciem), a przycisk
  „WYŁĄCZ MUZYKĘ” zapamiętuje wybór.
