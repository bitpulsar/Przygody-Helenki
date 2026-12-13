// FABUŁA: co się dzieje przy rozmowie z postaciami, zabawie i otwieraniu skrzyni.
import { G, tile, walkable, map, mamaSleeps, needBath, allCrayons, allNaps, allShells, beachCoins, npcHidden } from './state.js';
import {
  WEAR_TIME, WEAR, HANG_TIME, HANG, DAD_SPEED, WASH_TIME, DRY_TIME, BRUSH_TIME, BRUSH, SLEEP_TIME,
  RING_EVERY, DRIVE_TIME, FORT_TIME, LUNCH_TIME, DRAW_TIME, PICNIC_TIME, PICNIC,
  DRESS_TIME, DRESS, LIFT_TIME, LIFT, THROW_TIME, THROW, SUPPER_TIME,
} from './config.js';
import {
  TOTAL_STARS, FLOWERS_NEEDED, NAMES, SHELVES, STOCK, TOWELS, KIDS, LIKE_MAX, OREO_PACK, FORT_NEED, SHELL_NEED, ICE_NEED,
  NPCS, BAUBLE_NEED, CLOTHES, SNOW_MAX,
} from './data/items.js';
import { DOORS, TATA, OPELEK, WASH_MAP, SCHOOL, BEACH, XMAS } from './data/maps.js';
import { TOYS } from './data/rides.js';
import { lines, fill, TOAST, STAR_HINT } from './data/dialogs.js';
import { say, hud, toast, ending, vars } from './ui.js';
import { beep, jingle, ring, honk, engine } from './audio.js';
import { duckMusic } from './music.js';

const L = key => lines(key, vars());
// Mama w nocy: najpierw przypomina o kąpieli i myciu zębów, a potem mówi już tylko dobranoc.
const mamaNight = () => needBath() ? 'mamaNightBath' : !G.S.teeth ? 'mamaNightTeeth' : 'mamaNight';
const allGifts = () => Object.values(KIDS).every(k => G.S.inv[k.gift]);
const allShelved = () => Object.keys(G.S.shelf).length >= Object.keys(SHELVES).length;

// Dziecko dostaje ciastko Reoreo: sympatia rośnie o jeden poziom.
// Na najwyższym poziomie dziecko daje prezent. Zwraca false, gdy nie ma czym częstować.
function shareOreo(id) {
  const S = G.S;
  if (!S.like[id] || S.like[id] >= LIKE_MAX || !S.inv.oreo) return false;
  S.inv.oreo--; S.like[id]++;
  if (S.like[id] < LIKE_MAX) {
    beep(784, 0.08); setTimeout(() => beep(1046, 0.12), 90);
    say(L(id + 'Oreo'), hud);
  } else {
    S.inv[KIDS[id].gift] = 1;
    jingle();
    say(L(id + 'Gift'), () => { hud(); checkWin(); });
  }
  return true;
}

export function talk(npc) {
  const S = G.S;
  switch (npc.id) {
    case 'mama':
      if (S.night && mamaSleeps()) say(L(mamaNight())); // w nocy mama nie wysyła już z domu
      else if (S.q.mama === 0) { S.q.mama = 1; say(L('mamaStart'), hud); }
      else if (S.q.mama === 1 && S.inv.flower >= FLOWERS_NEEDED) {
        S.inv.flower -= FLOWERS_NEEDED; S.q.mama = 2; S.inv.cookie++;
        jingle(); say(L('mamaDone'), hud);
      }
      else if (S.q.mama === 1) say(L('mamaProgress'));
      // Po kwiatkach: zakupy w Aldiku
      else if (S.q.zakupy === 0) { S.q.zakupy = 1; S.inv.coin = 1; say(L('mamaShop'), hud); }
      else if (S.q.zakupy === 1) say(L('mamaShopWait'));
      else if (S.q.zakupy === 2) {
        S.inv.bag = 0; S.q.zakupy = 3; S.stars++;
        jingle(); say(L('mamaShopDone'), () => { hud(); checkWin(); });
      }
      // Po zakupach: wieczorna kąpiel (a jeśli Helenka już jest czysta i sucha, od razu gwiazdka)
      else if (S.q.mycie === 0 && S.clean && !S.wet) {
        S.q.mycie = 4; S.stars++;
        jingle(); say(L('mamaWashClean'), () => { hud(); checkWin(); });
      }
      else if (S.q.mycie === 0) { S.q.mycie = 1; say(L('mamaWash'), hud); }
      else if (S.q.mycie === 1) say(L('mamaWashWait'));
      else if (S.q.mycie === 2) say(L('mamaWashWet'));
      else if (S.q.mycie === 3) {
        S.q.mycie = 4; S.stars++;
        jingle(); say(L('mamaWashDone'), () => { hud(); checkWin(); });
      }
      else say(L(S.night ? mamaNight() : 'mamaAfter'));
      break;

    // Pani kasjerka w Aldiku: za monetę pakuje banany i mleko do siatki.
    case 'kasjerka':
      if (S.q.zakupy === 1 && S.inv.banana && S.inv.milk && S.inv.coin) {
        S.inv.banana = 0; S.inv.milk = 0; S.inv.coin--; S.inv.bag = 1; S.q.zakupy = 2;
        beep(988, 0.08); setTimeout(() => beep(1318, 0.12), 90); // dzyń – kasa
        say(L('kasaPay'), hud);
      }
      // kupon od pani z Aldika → paczka ciastek Reoreo
      else if (S.inv.coupon) {
        S.inv.coupon = 0; S.inv.oreo = OREO_PACK; S.q.sprzedawczyni = 3;
        beep(988, 0.08); setTimeout(() => beep(1318, 0.12), 90);
        say(L('kasaOreo'), hud);
      }
      else if (S.q.zakupy === 1) say(L('kasaNeed'));
      else if (S.q.zakupy >= 2) say(L('kasaAfter'));
      else say(L('kasaHello'));
      break;

    case 'cat':
      if (S.inv.ball) {
        S.inv.ball = 0; S.q.cat = 2; S.stars++;
        jingle(); say(L('catGive'), () => { hud(); checkWin(); });
      }
      else if (S.q.cat === 2) say(L('catAfter'));
      else { S.q.cat = 1; say(L('catStart'), hud); }
      break;

    // Gargamel chce ciasteczko. Po poczęstunku zostaje przyjacielem i chodzi za Helenką.
    case 'dog':
      if (S.inv.cookie) {
        S.inv.cookie--; S.q.dog = 2; S.stars++;
        S.pet = { x: npc.x, y: npc.y, tx: npc.x, ty: npc.y, dir: 'down', moving: false };
        jingle(); say(L('dogGive'), () => { hud(); checkWin(); });
      }
      else if (S.q.dog === 1) say(L('dogWait'));
      else { S.q.dog = 1; say(L('dogStart'), hud); }
      break;

    case 'zuzia':
      if (S.inv.shovel && S.q.zuzia >= 1) {
        S.inv.shovel = 0; S.q.zuzia = 2; S.stars++;
        jingle(); say(L('zuziaGive'), () => { hud(); checkWin(); });
      }
      else if (shareOreo('zuzia')) break;
      else if (S.q.zuzia === 2 && S.like.zuzia >= LIKE_MAX) say(L('zuziaFriend'));
      else if (S.q.zuzia === 2) say([...L('zuziaAfter'), ...L('zuziaWant')]);
      else { S.q.zuzia = 1; S.like.zuzia = Math.max(1, S.like.zuzia); say(L('zuziaStart'), hud); }
      break;

    // Maciuś z parku: lubi gwiazdy i ciastka Reoreo.
    case 'macius':
      if (!S.like.macius) { S.like.macius = 1; say(L('maciusStart'), hud); }
      else if (shareOreo('macius')) break;
      else say(L(S.like.macius >= LIKE_MAX ? 'maciusFriend' : 'maciusWant'));
      break;

    // Babcia Dorotka: najpierw domek z poduszek, potem obiad, a na koniec pora wracać.
    case 'babcia':
      if (S.q.babcia === 2) { S.q.babcia = 3; jingle(); say(L('babciaHello'), hud); }
      else if (S.q.babcia === 3) say(L('babciaFort'));
      else if (S.q.babcia === 4) say(L('babciaLunch'));
      else say(L('babciaBye'));
      break;

    // Rudy kotek babci: można go pogłaskać.
    case 'wiciu':
      beep(880, 0.06, 'triangle'); setTimeout(() => beep(660, 0.1, 'triangle'), 90);
      say(L('wiciu'));
      break;

    // Mama i tata przyjechali z Helenką do babci.
    case 'mamaB': say(L(S.q.babcia >= 5 ? 'mamaBabciaBye' : 'mamaBabcia')); break;
    case 'tataB':
      if (S.q.babcia >= 5 && waitForStars('starsLeftTata')) break;
      say(L(S.q.babcia >= 5 ? 'tataBabciaBye' : 'tataBabcia'));
      break;

    // PRZEDSZKOLE NR 14
    // Pani Joanna: kredki → rysunek malinki przy stoliku. Rysunek przypina na tablicy pani Agnieszka.
    case 'joanna':
      if (S.q.malinki === 0 && !allCrayons()) { S.q.malinki = 1; say(L('joannaStart'), hud); }
      else if (S.q.malinki <= 1 && allCrayons()) {
        S.inv.crayon = 0; S.q.malinki = 2;
        jingle(); say(L('joannaCrayons'), hud);
      }
      else if (S.q.malinki === 1) say(L('joannaProgress'));
      else if (S.q.malinki === 2) say(L('joannaDraw'));
      else if (S.q.malinki === 3) say(L('joannaShow'));
      else say(L('joannaAfter'));
      break;

    case 'agnieszka':
      if (S.q.malinki === 3) {
        S.inv.drawing = 0; S.q.malinki = 4; S.stars++;
        jingle(); say(schoolDone(L('agnieszkaHang')), () => { hud(); checkWin(); });
      }
      else if (S.q.malinki === 4) say(L('agnieszkaAfter'));
      else if (S.q.malinki === 0) say(L('agnieszkaHello'));
      else say(L('agnieszkaWait'));
      break;

    // Babcia Dorotka w przedszkolu: maluszki zasną, kiedy dostaną swoje przytulanki.
    case 'babciaP':
      if (S.q.maluszki < 2 && allNaps()) {
        S.q.maluszki = 2; S.stars++;
        jingle(); say(schoolDone(L('babciaPDone')), () => { hud(); checkWin(); });
      }
      else if (S.q.maluszki === 0) { S.q.maluszki = 1; say(L('babciaPHello'), hud); }
      else if (S.q.maluszki === 1) say(L('babciaPProgress'));
      else say(L(S.q.babcia === 1 ? 'babciaPLunch' : 'babciaPAfter'));
      break;

    // NAD MORZEM: mama daje zadania (muszelki, bursztyn), a od Helenki dostaje lody.
    case 'mamaPl':
      if (S.q.lody === 1 && !S.iceFor.mama) giveIce('mama');
      else mamaBeach();
      break;
    // Tata podpowiada, gdzie płacze dziewczynka i gdzie leży jej piłka.
    case 'tataPl':
      if (S.q.lody === 1 && !S.iceFor.tata) giveIce('tata');
      else if (S.q.lody === 1) say(L('iceMama'));
      else if (S.q.pilka === 0) say(L('tataCry'));
      else if (S.q.pilka === 1 && !S.inv.beachball) say(L('tataBall'));
      else say(L('tataSea'));
      break;
    // Mała dziewczynka płacze, dopóki Helenka nie przyniesie jej piłki plażowej z końca mola.
    case 'dziewczynka':
      if (S.inv.beachball) {
        S.inv.beachball = 0; S.q.pilka = 2; S.inv.coin++;
        jingle(); say(coinGot(L('girlGive')), hud);
      }
      else if (S.q.pilka === 2) say(L('girlAfter'));
      else if (S.q.pilka === 1) say(L('girlWait'));
      else { S.q.pilka = 1; say(L('girlStart'), hud); }
      break;
    // Po lodach mama i tata czekają przy Opelku na parkingu.
    case 'mamaPa': if (!waitForStars('starsLeftPlaza')) say(L('mamaPa')); break;
    case 'tataPa': if (!waitForStars('starsLeftPlazaTata')) say(L('tataPa')); break;

    case 'dyrektor': say(L(S.q.przedszkole === 3 ? 'dyrektorMama' : 'dyrektor')); break;
    case 'kolezanka': case 'kolega': case 'swietlik': say(L(npc.id)); break;

    // Mama przyszła po Helenkę do szatni, a potem czeka przy Opelku.
    case 'mamaP':
      if (S.q.przedszkole === 3) { S.q.przedszkole = 4; jingle(); say(L('mamaPickup'), hud); }
      break;
    case 'mamaA': if (!waitForStars('starsLeftMama')) say(L('mamaCar')); break;

    // Ulubiona pani z Aldika: towar na regały. W nagrodę bierze Helenkę na ręce i daje kupon na Reoreo.
    case 'sprzedawczyni':
      if (S.q.sprzedawczyni === 0) { S.q.sprzedawczyni = 1; say(L('aldiStart'), hud); }
      else if (S.q.sprzedawczyni === 1 && !allShelved()) say(L('aldiProgress'));
      else if (S.q.sprzedawczyni === 1) {
        S.q.sprzedawczyni = 2; S.inv.coupon = 1;
        jingle();
        say(L('aldiDone'), () => {
          S.hug = { n: npc, t: 0, dur: 3.4 };
          beep(523, 0.1, 'triangle'); setTimeout(() => beep(784, 0.14, 'triangle'), 120);
          say(L('aldiHug'), hud);
        });
      }
      else if (S.q.sprzedawczyni === 2) say(L('aldiCoupon'));
      else say(L('aldiAfter'));
      break;

    // WIGILIA U WUJKA ERNESTA (etapy q.wiktoria w js/state.js)
    // Wiktoria i wujek Ernest: choinka, bitwa na śnieżki, kolacja i pożegnanie.
    case 'wiktoria': case 'ernest': {
      const w = S.q.wiktoria;
      if (w === 2 && !S.q.choinka) { S.q.choinka = 1; jingle(); say(L('treeStart'), hud); }
      else if (w === 2) say(L(npc.id + 'Tree'));
      else if (w === 3) snowTarget(npc);
      else say(L(npc.id + (w === 4 ? 'Supper' : 'Bye')));
      break;
    }
    // Tata podniesie Helenkę do czubka choinki, w ogrodzie rzuca się śnieżkami, a po kolacji czeka przy Opelku.
    case 'tataW': {
      const w = S.q.wiktoria;
      if (w === 2) say(L('tataTree'));
      else if (w === 3) snowTarget(npc);
      else if (w === 4) say(L('tataSupper'));
      else if (!waitForStars('starsLeftXmasTata')) say(L('tataXmasCar'));
      break;
    }
    // Mama i ciocia Daniela gotują w kuchni wigilijną kolację. Ciocia wie, gdzie są ciepłe rzeczy Wiktorii.
    case 'mamaW': {
      const w = S.q.wiktoria;
      if (w === 5) { if (!waitForStars('starsLeftXmas')) say(L('mamaXmasCar')); }
      else say(L(w === 2 ? 'mamaKitchen' : w === 3 ? 'mamaSnow' : 'mamaSupper'));
      break;
    }
    case 'daniela': {
      const w = S.q.wiktoria;
      if (w === 3) say(L(S.warmKit ? 'danielaSnow' : CLOTHES.every(k => S.inv[k]) ? 'danielaDress' : 'danielaClothes'));
      else say(L(w === 2 ? 'danielaKitchen' : w === 4 ? 'danielaSupper' : 'danielaBye'));
      break;
    }
  }
}

// Regał w Aldiku: Helenka odkłada pasujący produkt (gdy zadanie pani z Aldika już trwa).
export function shelf(c) {
  const S = G.S, sh = SHELVES[c];
  const T = key => lines(key, { ...vars(), dept: sh.name, item: NAMES[sh.item] });
  if (S.shelf[sh.item]) return say(T('shelfFull'));
  if (!S.q.sprzedawczyni) { beep(440, 0.08, 'triangle'); return say(T('shelfEmpty')); }
  if (!S.inv[sh.item]) { beep(330, 0.1, 'triangle'); return say(T('shelfWrong')); }
  S.inv[sh.item] = 0; S.shelf[sh.item] = true;
  beep(988, 0.08); setTimeout(() => beep(1318, 0.12), 90);
  const ls = T('shelfPut');
  if (allShelved()) ls.push(...L('shelfAll'));
  say(ls, hud);
}

// Kosz z owocami albo lodówka w Aldiku: banany i mleko można wziąć dopiero z listą zakupów od mamy.
export function stock(c) {
  const S = G.S, st = STOCK[c];
  const T = key => lines(key, { ...vars(), stock: st.name });
  if (!st.item) { beep(440, 0.08, 'triangle'); return say(T('stockLook')); }
  if (S.q.zakupy === 0) { beep(440, 0.08, 'triangle'); return say(T('stockBefore')); }
  if (S.q.zakupy >= 2) return say(T('stockDone'));
  if (S.inv[st.item]) return say(T('stockHave'));
  S.inv[st.item] = 1;
  beep(660, 0.1); setTimeout(() => beep(990, 0.12), 80);
  const ls = T('stockTake');
  if (Object.values(STOCK).every(s => !s.item || S.inv[s.item])) ls.push(...L('stockAll'));
  say(ls, hud);
}

// PLECAK: wisi na wieszaku w korytarzu. Helenka zdejmuje go i zakłada (animacja w js/render.js).
// Wieczorem, kiedy czas na kąpiel, może go też odwiesić (off: true).
// (x, y) – kafelek wieszaka.
// Wieczorem (kąpiel) i w nocy (przed snem) plecak można odwiesić.
const bathTime = () => G.S.q.mycie > 0 || G.S.q.tata > 0 || G.S.night;
export function hanger(x, y) {
  const S = G.S;
  if (S.pack && !bathTime()) { beep(440, 0.08, 'triangle'); return say(L('packEmpty')); }
  S.wear = { t: 0, dur: S.pack ? HANG_TIME : WEAR_TIME, x, y, off: S.pack };
  if (S.pack) { beep(262, 0.06); setTimeout(() => beep(330, 0.06), 110); } // szelki: klik, klik
  else beep(523, 0.08, 'triangle');
}

// Bez plecaka Helenka nie wyjdzie na dwór: mama woła z kuchni na górze.
export function forgotPack() {
  beep(660, 0.1, 'triangle'); setTimeout(() => beep(880, 0.14, 'triangle'), 120);
  say(L('packForgot'));
}

// W nocy Helenka nie wychodzi z domu: mama woła z góry, że czas spać.
export function nightStay() {
  beep(660, 0.1, 'triangle'); setTimeout(() => beep(523, 0.14, 'triangle'), 120);
  say(L('nightStay'));
}

// Zegar zakładania (i odwieszania) plecaka: dźwięki na początku kolejnych części,
// a na końcu Helenka jest gotowa na przygodę albo na kąpiel.
export function tickWear(dt) {
  const S = G.S, A = S.wear;
  if (!A) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur, now = p => u0 < p && u >= p;
  if (A.off) {
    if (now(HANG.hook)) beep(392, 0.08, 'triangle');                                  // hop, na haczyk
  } else {
    if (now(WEAR.down)) beep(392, 0.08, 'triangle');                                  // hop, z wieszaka
    if (now(WEAR.back)) { beep(262, 0.06); setTimeout(() => beep(330, 0.06), 110); } // szelki: klik, klik
    if (now(WEAR.hop)) jingle();
  }
  if (u < 1) return;
  S.wear = null; S.pack = !A.off; S.dir = 'down';
  hud(); // plecak w panelu pojawia się albo znika
  if (A.off) { beep(784, 0.08); setTimeout(() => beep(1046, 0.12), 90); }
  // po odwieszeniu: co dalej – kąpiel, mycie zębów (w nocy) albo już łóżeczko
  const hung = !S.night || needBath() ? 'packHung' : S.teeth ? 'packHungNight' : 'packHungTeeth';
  say(L(A.off ? hung : 'packReady'));
}

// TATA: kiedy Helenka ma się wykąpać, a ma jeszcze plecak na plecach, tata wychodzi z sypialni
// do korytarza (TATA w maps.js), podchodzi do niej i mówi, żeby zawiesiła plecak na wieszaku.
// Potem wraca do łóżka. Zwraca true, kiedy tata właśnie wyszedł.
export function dadComes() {
  const S = G.S, q = S.q;
  if (S.dad || !S.pack || q.tata === 2 || (q.tata === 0 && q.mycie !== 1)) return false;
  if (S.map !== TATA.map || S.x < TATA.hall) return false;
  S.dad = { map: S.map, path: dadPath(), i: 0, t: 0, dir: 'right', back: false, talk: false };
  beep(196, 0.12, 'triangle'); // skrzyp! drzwi sypialni
  return true;
}

const dirTo = (ax, ay, bx, by) => bx > ax ? 'right' : bx < ax ? 'left' : by > ay ? 'down' : 'up';
// Czy na kafelku (x, y) bieżącej mapy jest przejście na inną mapę (drzwi, schody).
const isDoor = (x, y) => DOORS.some(d => d.map === G.S.map && d.tile === tile(x, y));

// Najkrótsza droga (szukanie wszerz) od kafelka start do pierwszego kafelka, na którym goal(x, y)
// jest prawdą. free(x, y) – czy można tam wejść. Zwraca listę kafelków [x, y] albo null.
function findPath(start, goal, free) {
  const from = new Map([[String(start), null]]), todo = [start];
  for (const p of todo) { // todo rośnie w trakcie pętli
    if (goal(...p)) {
      const path = [];
      for (let c = p; c; c = from.get(String(c))) path.unshift(c);
      return path;
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = [p[0] + dx, p[1] + dy];
      if (!from.has(String(n)) && free(...n)) { from.set(String(n), p); todo.push(n); }
    }
  }
  return null;
}

// Najkrótsza droga taty od drzwi sypialni na kafelek obok Helenki.
// Tata omija meble i schody (żeby nie zszedł do piwnicy). Obok Gargamela może przejść,
// ale nie staje na jego kafelku.
function dadPath() {
  const S = G.S;
  const free = (x, y) => walkable(x, y) && !(x === S.x && y === S.y) && !isDoor(x, y);
  const pet = (x, y) => S.pet && x === S.pet.x && y === S.pet.y;
  const near = (x, y) => Math.abs(x - S.x) + Math.abs(y - S.y) === 1 && !pet(x, y);
  return findPath(TATA.door, near, free) || [TATA.door]; // nie ma przejścia: tata zostaje w drzwiach
}

// Zegar taty: idzie krok po kroku. Na miejscu rozmawia z Helenką, a potem wraca do sypialni.
export function tickDad(dt) {
  const S = G.S, A = S.dad;
  if (!A || A.talk) return;
  const last = A.path.length - 1;
  A.t += dt * DAD_SPEED;
  while (A.t >= 1 && A.i < last) { A.t--; A.i++; }
  if (A.i < last) { A.dir = dirTo(...A.path[A.i], ...A.path[A.i + 1]); return; }
  A.t = 0;
  if (A.back) { S.dad = null; return; } // tata wrócił do sypialni
  const [x, y] = A.path[last];
  A.dir = dirTo(x, y, S.x, S.y); S.dir = dirTo(S.x, S.y, x, y); // patrzą na siebie
  A.talk = true;
  say(L('tataPack'), () => {
    S.q.tata = 2;
    A.talk = false; A.back = true; A.path.reverse(); A.i = 0;
    hud();
  });
}

// KĄPIEL: Helenka wchodzi do wanny albo pod prysznic (animacja w js/render.js).
// kind – 'bath' albo 'shower' (WASH w maps.js); (x, y) – kafelek wanny lub prysznica.
// Kąpać się można zawsze, ale do zadania mamy liczy się dopiero kąpiel po jej prośbie.
// Plecak trzeba najpierw odwiesić na wieszak: za pierwszym razem tata woła Helenkę do korytarza.
export function wash(kind, x, y) {
  const S = G.S;
  if (S.map !== WASH_MAP) { beep(440, 0.08, 'triangle'); return say(L('bathAway')); } // u babci się nie kąpiemy
  if (S.wet) { beep(440, 0.08, 'triangle'); return say(L('washAgain')); }
  if (S.pack) {
    beep(660, 0.1, 'triangle'); setTimeout(() => beep(880, 0.14, 'triangle'), 120);
    if (S.q.tata < 2) { S.q.tata = 1; return say(L('tataCall')); }
    return say(L('packOff'));
  }
  S.bath = { t: 0, dur: WASH_TIME, kind, x, y };
  beep(330, 0.08, 'triangle'); setTimeout(() => beep(220, 0.14, 'sine'), 90); // chlup!
}

// Zegar kąpieli: bąbelki pękają, a na końcu Helenka jest czysta, ale mokra.
export function tickWash(dt) {
  const S = G.S, A = S.bath;
  if (!A) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur;
  for (const p of [0.3, 0.45, 0.6, 0.75]) if (u0 < p && u >= p) beep(900 + p * 600, 0.05, 'sine'); // plum!
  if (u < 1) return;
  S.bath = null; S.wet = true; S.dir = 'down';
  if (S.q.mycie === 1) S.q.mycie = 2;
  jingle();
  say([...L(A.kind + 'Done'), ...L('washWet')], hud);
}

// Ręcznik na wieszaku: mokra Helenka wyciera się tylko swoim. (x, y) – kafelek ręcznika.
export function towel(c, x, y) {
  const S = G.S, tw = TOWELS[c];
  const T = key => lines(key, { ...vars(), color: tw.color, owner: tw.owner });
  beep(440, 0.08, 'triangle');
  if (!S.wet) return say(T(tw.mine ? 'towelMine' : 'towelOther'));
  if (!tw.mine) return say(T('towelWrong'));
  S.dry = { t: 0, dur: DRY_TIME, c, col: tw.col, x, y };
}

// Zegar wycierania: szuru-buru, a na końcu Helenka jest sucha.
export function tickDry(dt) {
  const S = G.S, A = S.dry;
  if (!A) return;
  const n0 = Math.floor(A.t * 5);
  A.t += dt;
  if (Math.floor(A.t * 5) > n0 && A.t < A.dur) beep(200 + (n0 % 2) * 60, 0.04, 'triangle'); // szuru, szuru
  if (A.t < A.dur) return;
  S.dry = null; S.wet = false; S.clean = true; S.dir = 'down';
  const ls = L('towelDry');
  if (S.q.mycie === 2) { S.q.mycie = 3; ls.push(...L('towelBack')); }
  if (S.night && !S.teeth) ls.push(...L('towelTeeth')); // w nocy przed snem jeszcze zęby
  beep(784, 0.08); setTimeout(() => beep(1046, 0.12), 90);
  say(ls, hud);
}

// UMYWALKA (SINK w maps.js): w dzień Helenka myje przy niej rączki, a w nocy, przed snem, także zęby
// (animacja w js/render.js). Szczoteczka stoi tylko w domu, w łazience na górze (WASH_MAP).
// (x, y) – kafelek umywalki.
export function teeth(x, y) {
  const S = G.S;
  if (!S.night || S.map !== WASH_MAP) return look('sink');
  if (S.teeth) { beep(440, 0.08, 'triangle'); return say(L('teethAgain')); }
  S.brush = { t: 0, dur: BRUSH_TIME, x, y };
  beep(1568, 0.05, 'triangle'); setTimeout(() => beep(1318, 0.06, 'triangle'), 70); // psst – pasta na szczoteczkę
}

// Zegar mycia zębów: szoru, szoru, potem płukanie buzi, a na końcu ząbki lśnią.
export function tickBrush(dt) {
  const S = G.S, A = S.brush;
  if (!A) return;
  const u0 = A.t / A.dur, n0 = Math.floor(A.t * 8);
  A.t += dt;
  const u = A.t / A.dur;
  if (u < BRUSH.rinse && Math.floor(A.t * 8) > n0) beep(1100 + (n0 % 2) * 250, 0.03, 'triangle'); // szoru, szoru
  if (u0 < BRUSH.rinse && u >= BRUSH.rinse) { beep(330, 0.08, 'sine'); setTimeout(() => beep(262, 0.1, 'sine'), 90); } // plum – płukanie
  if (u < 1) return;
  S.brush = null; S.teeth = true; S.dir = 'down'; G.needRelease = true;
  const ls = L('teethDone');
  ls.push(...L(S.wet ? 'washWet' : needBath() ? 'teethBath' : 'teethBed')); // co dalej przed snem
  beep(784, 0.08); setTimeout(() => beep(1046, 0.12), 90);
  say(ls, hud);
}

// Pani z Aldika trzyma Helenkę na rękach (zegar idzie także podczas rozmowy).
export function tickHug(dt) {
  const H = G.S.hug;
  if (!H) return;
  H.t += dt;
  if (H.t >= H.dur) { G.S.hug = null; G.needRelease = true; }
}

// Rzeczy w domu: krótki tekst po wejściu w nie (mikrofon jeszcze gra melodyjkę).
// Na tablicy w sali Malinek wisi rysunek Helenki, kiedy przypnie go pani Agnieszka.
export function look(key) {
  if (key === 'mic') jingle(); else beep(440, 0.08, 'triangle');
  if (key === 'board' && G.S.q.malinki === 4) key = 'boardMine';
  say(L(key));
}

// Koniec zabawy na placu: pierwszy raz z opowiadaniem, potem już tylko okrzyk.
// Za wypróbowanie wszystkich zabawek jest gwiazdka.
export function played(ride) {
  const S = G.S;
  if (S.toys[ride.id]) { toast(ride.name + '! SUPER!'); return beep(760, 0.08, 'triangle'); }
  S.toys[ride.id] = true;
  if (Object.keys(S.toys).length < TOYS) { beep(880, 0.1); return say(L(ride.key), hud); }
  S.stars++;
  jingle();
  say([...L(ride.key), ...L('toysAll')], () => { hud(); checkWin(); });
}

export function chest() {
  const S = G.S;
  if (S.open) return say(L('chestEmpty'));
  if (!S.inv.key) return say(L('chestLocked'));
  S.inv.key = 0; S.open = true; S.q.chest = 2; S.inv.telescope = 1;
  jingle();
  const ls = L('chestOpen');
  if (S.stars < TOTAL_STARS) ls.push(...L('chestNeedStars'));
  if (!allGifts()) ls.push(...L('chestNeedGifts'));
  say(ls, () => { hud(); checkWin(); });
}

// Wszystko zebrane: teleskop, prezenty od dzieci (szkiełko i mapa nieba) i wszystkie gwiazdki.
const ready = () => G.S.inv.telescope && allGifts() && G.S.stars >= TOTAL_STARS;
// Helenka jest u babci, w przedszkolu, nad morzem albo w drodze: na teleskop poczekamy do powrotu do domu.
const away = () => (G.S.q.babcia >= 2 && G.S.q.babcia <= 5) || (G.S.q.przedszkole >= 1 && G.S.q.przedszkole <= 4)
  || (G.S.q.plaza >= 2 && G.S.q.plaza <= 3) || (G.S.q.wiktoria >= 2 && G.S.q.wiktoria <= 5);

// Helenka patrzy przez teleskop w niebo i zapada noc. Teraz trzeba iść spać – sen kończy grę.
export function checkWin() {
  const S = G.S;
  if (S.won || away() || !ready()) return;
  S.won = true; S.night = true;
  jingle();
  say(L('win'), hud);
}

// ŁÓŻECZKO Helenki: w dzień tylko je oglądamy, w nocy Helenka kładzie się spać.
// Po teleskopie sen kończy grę, a po powrocie od babci (gdy czegoś jeszcze brakuje) zaczyna się nowy dzień.
// Przed snem zawsze kąpiel (po wyjściu na dwór i po każdym nowym dniu) i mycie zębów.
// Plecak trzeba zawiesić na wieszaku. (x, y) – górny kafelek łóżeczka (z poduszką).
export function bed(x, y) {
  const S = G.S;
  beep(440, 0.08, 'triangle');
  if (!S.night) return say(L('bedDay'));
  if (S.wet) return say(L('washAgain'));
  if (needBath()) return say(L('bedBathFirst'));   // przed snem kąpiel…
  if (!S.teeth) return say(L('bedTeethFirst'));    // …i mycie zębów
  if (S.pack) return say(L('packBed'));
  const wake = !S.won;
  S.sleep = { t: 0, dur: SLEEP_TIME, x, y, go: false, wake };
  say(L(wake ? 'sleepNight' : 'sleepStart'), () => { S.sleep.go = true; duckMusic(SLEEP_TIME + 0.5); });
}

// Rano: Helenka budzi się w łóżeczku i może dokończyć przygody.
// Wieczorem znowu trzeba będzie się wykąpać i umyć zęby.
// Pierwszego ranka po obiedzie u babci Dorotki jest Wigilia: mama zaprasza do wujka Ernesta.
function newDay() {
  const S = G.S;
  S.sleep = null; S.night = false; S.dir = 'down';
  S.clean = false; S.teeth = false;
  G.flash = 1.2; G.needRelease = true;
  [523, 659, 784, 1046, 784, 1318].forEach((f, i) => setTimeout(() => beep(f, 0.12, 'triangle'), i * 120)); // kukuryku!
  const ls = L('newDay');
  if (S.q.babcia === 6 && !S.q.wiktoria) { S.q.wiktoria = 1; ls.push(...L('xmasInvite')); }
  say(ls, hud);
}

// Zegar zasypiania: kołysanka, ekran ciemnieje, a na końcu sen, czyli ekran końcowy.
export function tickSleep(dt) {
  const A = G.S.sleep;
  if (!A || !A.go || G.ended) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur;
  [[0.05, 784], [0.22, 659], [0.39, 587], [0.56, 523]].forEach(([p, f]) => { if (u0 < p && u >= p) beep(f, 0.5, 'triangle'); });
  if (u >= 1) { if (A.wake) newDay(); else ending(); }
}

// ---------- WYPRAWA DO BABCI DOROTKI ----------

// TELEFON na stoliku w korytarzu dzwoni, dopóki Helenka go nie odbierze.
export const phoneRings = () => G.S.q.babcia === 0;
let ringN = -1;
export function tickPhone() {
  if (!phoneRings() || G.dialog || !map().some(r => r.includes('!'))) return;
  const n = Math.floor(G.clock / RING_EVERY);
  if (n !== ringN) { ringN = n; ring(); }
}
export function phone() {
  const S = G.S;
  if (!phoneRings()) { beep(440, 0.08, 'triangle'); return say(L('phoneQuiet')); }
  S.q.babcia = 1;
  beep(880, 0.06); setTimeout(() => beep(660, 0.08), 80); // klik – słuchawka podniesiona
  say(L('phoneCall'), hud);
}

// Tam nie wolno wejść (WARN w maps.js): jezdnia poza pasami, głębokie morze, wydmy.
// Krótkie ostrzeżenie na ekranie (TOAST w dialogs.js) i trzeba puścić strzałkę.
export function warn(key) {
  beep(330, 0.1, 'triangle');
  toast(TOAST[key]);
  G.needRelease = true;
}

// OPELEK: rano tata wiezie Helenkę do przedszkola, a po południu przywozi ją z niego mama.
// Po przedszkolu cała rodzina jedzie nad morze (BEACH w maps.js), a stamtąd po lodach wraca do domu.
// Do babci jedzie się po telefonie (ale najpierw przedszkole i morze), a do domu po obiedzie (wtedy zapada noc).
// Następnego ranka jest Wigilia u wujka Ernesta (XMAS w maps.js), skąd wraca się po kolacji (znowu w nocy).
export function car() {
  const S = G.S, sp = OPELEK.spots[S.map], q = S.q.babcia, p = S.q.przedszkole, pl = S.q.plaza;
  if (!sp) return;
  beep(440, 0.08, 'triangle');
  if (S.map === SCHOOL.map) { // pod przedszkolem
    if (p === 4) {
      if (waitForStars('starsLeftMama')) return;
      return say(L('carPickup'), () => startDrive(sp, sp.to, 'mama'));
    }
    if (p === 3) return say(L('carMama'));
    return say(L(tataLeaving() ? 'carLeave' : 'carGone'));
  }
  if (S.map === BEACH.parking) { // nad morzem: wracamy dopiero po lodach na plaży
    if (pl < 3) return say(L('carBeachWait'));
    if (waitForStars('starsLeftPlaza')) return;
    return say(L('carBeachBack'), () => startDrive(sp, sp.to, 'tata'));
  }
  if (S.map === XMAS.map) { // u wujka Ernesta: wracamy dopiero po wigilijnej kolacji
    if (S.q.wiktoria < 5) return say(L('carXmasWait'));
    if (waitForStars('starsLeftXmas')) return;
    return say(L('carXmasBack'), () => { S.night = true; startDrive(sp, sp.to, 'tata'); });
  }
  if (q < 2 || q > 5) { // w domu
    if (p === 0) return say([...L('carSchool'), ...(q === 1 ? L('carSchoolFirst') : [])], () => startDrive(sp, SCHOOL.map, 'tata'));
    if (pl === 1) return say([...L('carBeach'), ...(q === 1 ? L('carBeachFirst') : [])], () => startDrive(sp, BEACH.parking, 'tata'));
    if (S.q.wiktoria === 1) return say(L('carXmas'), () => startDrive(sp, XMAS.map, 'tata'));
    if (q === 1) return say(L('carGo'), () => startDrive(sp, sp.to, 'tata'));
    return say(L(q === 0 ? 'carHome' : 'carRest'));
  }
  if (q < 5) return say(L('carWait'));
  if (waitForStars('starsLeftTata')) return;
  say(L('carBack'), () => { S.night = true; startDrive(sp, sp.to, 'tata'); });
}
// Tata jeszcze nie odjechał spod przedszkola (wraca do Opelka albo właśnie odjeżdża).
const tataLeaving = () => !!G.S.escort || !!G.S.drive;

// Mapy, na których leżą jeszcze gwiazdki tu, skąd Opelek ma odjechać: na tej mapie i na mapach
// połączonych z nią drzwiami (przedszkole z parterem i piętrem, ogródek babci z jej domem,
// parking nad morzem z plażą).
function starMapsLeft() {
  const S = G.S, maps = new Set([S.map]);
  for (const m of maps) for (const d of DOORS) if (d.map === m) maps.add(d.to); // Set dopisuje w trakcie pętli
  return [...new Set(S.items.filter(i => !i.got && i.t === 'star' && maps.has(i.m)).map(i => i.m))];
}

// Do przedszkola, nad morze i do babci już się nie wraca, więc Opelek nie odjedzie bez wszystkich gwiazdek.
// Mama albo tata (rozmowa key) mówią wtedy, gdzie jeszcze szukać. Zwraca true, kiedy trzeba poczekać.
function waitForStars(key) {
  const left = starMapsLeft();
  if (!left.length) return false;
  const [first, ...rest] = L(key);
  say([first, ...left.map(m => [first[0], STAR_HINT[m]]), ...rest]);
  return true;
}

// Opelek odjeżdża z miejsca sp na mapę `to`; driver – kto prowadzi (tata albo mama).
function startDrive(sp, to, driver) {
  G.S.drive = { t: 0, dur: DRIVE_TIME, phase: 'out', sp, to, driver };
  engine();
}

// Zegar jazdy: Opelek odjeżdża (out), potem na nowej mapie przyjeżdża i parkuje (in).
// away – tata sam odjeżdża spod przedszkola, a Helenka zostaje (alone: nie siedzi w aucie).
// Rysunek auta i jego ruch: js/render.js.
export function tickDrive(dt) {
  const S = G.S, A = S.drive;
  if (!A) return;
  A.t += dt;
  if (A.t < A.dur) return;
  if (A.phase === 'away') { S.drive = null; return; }
  if (A.phase === 'out') {
    const sp = OPELEK.spots[A.to];
    S.map = A.to; [S.x, S.y] = sp.exit; S.tx = S.x; S.ty = S.y; S.moving = false; S.dir = 'down';
    if (S.pet) { S.pet.x = S.pet.tx = S.x; S.pet.y = S.pet.ty = S.y; S.pet.moving = false; } // Gargamel jedzie z nami
    S.drive = { t: 0, dur: DRIVE_TIME, phase: 'in', sp, to: A.to, driver: A.driver };
    G.flash = 0.5;
    return engine();
  }
  S.drive = null; G.needRelease = true;
  honk();
  if (A.to === SCHOOL.map) { S.q.przedszkole = 1; return say(L('arriveSchool'), startEscort); }
  if (A.to === BEACH.parking) { S.q.plaza = 2; return say(L('arrivePlaza'), hud); }
  if (S.q.przedszkole === 4) { // z mamą z przedszkola do domu: dzień trwa dalej, a mama zaprasza nad morze
    S.q.przedszkole = 5;
    if (!S.q.plaza) S.q.plaza = 1;
    return say(L('homeSchool'), () => { hud(); checkWin(); });
  }
  if (S.q.plaza === 3) { // znad morza do domu: dzień trwa dalej
    S.q.plaza = 4;
    return say(L('homePlaza'), () => { hud(); checkWin(); });
  }
  if (A.to === XMAS.map) { S.q.wiktoria = 2; return say(L('arriveXmas'), hud); }
  if (S.q.wiktoria === 5) { // od wujka Ernesta do domu: noc. Może to już koniec przygód?
    S.q.wiktoria = 6; S.warm = false; S.inv.snowball = 0;
    if (ready()) { S.won = true; jingle(); return say(L('winHome'), hud); }
    return say(L('homeXmas'), hud);
  }
  if (S.q.babcia === 1) { S.q.babcia = 2; return say(L('arriveBabcia'), hud); }
  // powrót do domu: noc. Może to już koniec przygód?
  S.q.babcia = 6; S.night = true;
  if (ready()) { S.won = true; jingle(); say(L('winHome'), hud); }
  else say(L('homeNight'), hud);
}

// ---------- PRZEDSZKOLE NR 14 ----------

// TATA ODPROWADZA HELENKĘ spod Opelka pod drzwi przedszkola (SCHOOL.door w maps.js):
// Helenka idzie przodem, tata krok za nią, a Gargamel za tatą (go). Pod drzwiami tata się żegna (talk),
// wraca do Opelka (back) i odjeżdża. Rysunek taty: js/render.js (S.escort.tata).
function startEscort() {
  const S = G.S, [gx, gy] = SCHOOL.door;
  const free = (x, y) => walkable(x, y) && !isDoor(x, y);
  const path = findPath([S.x, S.y], (x, y) => x === gx && y === gy, free) || [[S.x, S.y]];
  S.escort = { map: S.map, path, i: 0, t: 0, phase: 'go', tata: null };
  hud();
}

// Krok po ścieżce P: z kafelka i na i+1, u – jaka część kroku za nami. Poza ścieżką stoi na jej końcu.
function stepOn(P, i, u) {
  const n = P.length - 1, at = k => P[Math.max(0, Math.min(n, k))];
  const walk = i >= 0 && i < n;
  return { a: at(i), b: at(i + 1), u: walk ? u : 0, walk, dir: walk ? dirTo(...at(i), ...at(i + 1)) : null };
}

export function tickEscort(dt) {
  const S = G.S, A = S.escort;
  if (!A || A.phase === 'talk') return;
  const P = A.path, n = P.length - 1;
  A.t += dt * DAD_SPEED;
  while (A.t >= 1 && A.i < n) { A.t--; A.i++; }
  if (A.i >= n) A.t = 0;

  if (A.phase === 'back') { // tata wraca do Opelka, wsiada i odjeżdża
    A.tata = stepOn(P, A.i, A.t);
    A.tata.dir = A.tata.dir || 'down';
    if (A.i < n) return;
    S.escort = null;
    S.drive = { t: 0, dur: DRIVE_TIME, phase: 'away', sp: OPELEK.spots[A.map], driver: 'tata', alone: true };
    return engine();
  }

  // go: Helenka idzie przodem, a za nią tata i Gargamel
  const h = stepOn(P, A.i, A.t), d = stepOn(P, A.i - 1, A.t), g = stepOn(P, A.i - 2, A.t);
  [S.x, S.y] = h.a; [S.tx, S.ty] = h.b; S.t = h.u; S.moving = h.walk;
  if (h.walk) { S.dir = h.dir; S.step += dt * DAD_SPEED; }
  A.tata = { ...d, dir: d.dir || h.dir || 'up' };
  if (S.pet) { [S.pet.x, S.pet.y] = g.a; [S.pet.tx, S.pet.ty] = g.b; S.pet.moving = g.walk; }
  if (A.i < n) return;

  // pod drzwiami: tata i Helenka patrzą na siebie i się żegnają
  S.moving = false; S.t = 0;
  const t = P[Math.max(0, n - 1)];
  A.phase = 'talk';
  A.tata = { a: t, b: t, u: 0, walk: false, dir: n ? dirTo(...t, ...P[n]) : 'up' };
  if (n) S.dir = dirTo(...P[n], ...t);
  say(L('tataBye'), () => {
    S.q.przedszkole = 2;
    A.phase = 'back'; A.path = n ? P.slice(0, n).reverse() : [P[0]]; A.i = 0; A.t = 0;
    A.tata = stepOn(A.path, 0, 0);
    hud();
  });
}

// Oba zadania w przedszkolu skończone: po Helenkę przychodzi mama (czeka w szatni).
// ls – teksty ostatniego zadania; dopisujemy do nich wiadomość o mamie.
function schoolDone(ls) {
  const q = G.S.q;
  if (q.przedszkole === 2 && q.malinki === 4 && q.maluszki === 2) { q.przedszkole = 3; ls.push(...L('mamaCame')); }
  return ls;
}

// STOLIK w sali Malinek: po kredkach od pani Joanny Helenka rysuje tu malinkę.
export function paint(x, y) {
  const S = G.S, q = S.q.malinki;
  beep(440, 0.08, 'triangle');
  if (q !== 2) return say(L(q >= 3 ? 'tableDone' : 'table'));
  S.draw = { t: 0, dur: DRAW_TIME, x, y };
}

// Zegar rysowania: kredka skrzypi po kartce, a na końcu rysunek trafia do plecaka.
export function tickPaint(dt) {
  const S = G.S, A = S.draw;
  if (!A) return;
  const n0 = Math.floor(A.t * 5);
  A.t += dt;
  if (Math.floor(A.t * 5) > n0 && A.t < A.dur) beep(1400 + (n0 % 3) * 180, 0.03, 'triangle'); // skrzyp, skrzyp
  if (A.t < A.dur) return;
  S.draw = null; S.q.malinki = 3; S.inv.drawing = 1; G.needRelease = true;
  jingle();
  say(L('drawDone'), hud);
}

// LEŻACZEK z maluszkiem w sali babci Dorotki: z przytulanką maluszek zasypia.
export function nap(x, y) {
  const S = G.S, k = x + ',' + y;
  if (S.naps[k]) { beep(440, 0.08, 'triangle'); return say(L('napAsleep')); }
  if (!S.inv.plush) { beep(330, 0.1, 'triangle'); return say(L('napWant')); }
  S.inv.plush--; S.naps[k] = true;
  [659, 523, 392].forEach((f, i) => setTimeout(() => beep(f, 0.18, 'triangle'), i * 160)); // kołysanka
  const ls = L('napGive');
  if (allNaps()) ls.push(...L('napAll'));
  say(ls, hud);
}

// DOMEK Z PODUSZEK na dywanie u babci: Helenka układa przyniesione poduszki.
// Kiedy jest ich FORT_NEED, domek gotowy – Helenka wchodzi do środka i dostaje gwiazdkę.
export function fort() {
  const S = G.S;
  if (S.fort >= FORT_NEED) { S.inFort = { t: 0, dur: FORT_TIME }; return beep(523, 0.1, 'triangle'); }
  if (!S.inv.pillow) { beep(440, 0.08, 'triangle'); return say(L('fortEmpty')); }
  S.fort = Math.min(FORT_NEED, S.fort + S.inv.pillow); S.inv.pillow = 0;
  beep(392, 0.08, 'triangle'); setTimeout(() => beep(523, 0.1, 'triangle'), 100); // puf, puf
  if (S.fort < FORT_NEED) return say(L('fortPut'), hud);
  jingle();
  say(L('fortDone'), () => { S.inFort = { t: 0, dur: FORT_TIME, first: true }; hud(); });
}

// Zegar siedzenia w domku: Helenka chichocze, a za pierwszym razem dostaje gwiazdkę.
export function tickFort(dt) {
  const S = G.S, A = S.inFort;
  if (!A) return;
  const n0 = Math.floor(A.t * 3);
  A.t += dt;
  if (Math.floor(A.t * 3) > n0 && n0 % 3 === 1) beep(1046 + (n0 % 2) * 200, 0.05, 'triangle'); // hi, hi!
  if (A.t < A.dur) return;
  S.inFort = null; G.needRelease = true;
  if (!A.first) { toast(TOAST.fort); return beep(760, 0.08, 'triangle'); }
  S.stars++;
  if (S.q.babcia < 4) S.q.babcia = 4;
  jingle();
  say(L('fortStar'), () => { hud(); checkWin(); });
}

// OBIAD u babci: przy stole (LUNCH w maps.js), dopiero gdy domek z poduszek jest gotowy.
export function lunch(x, y) {
  const S = G.S, q = S.q.babcia;
  beep(440, 0.08, 'triangle');
  if (q >= 5) return say(L('lunchAfter'));
  if (q < 4) return say(L('lunchWait'));
  S.lunch = { t: 0, dur: LUNCH_TIME, x, y };
}

// Zegar obiadu: łyżka stuka o talerz, a na końcu gwiazdka i pora wracać do domu.
export function tickLunch(dt) {
  const S = G.S, A = S.lunch;
  if (!A) return;
  const n0 = Math.floor(A.t * 1.5);
  A.t += dt;
  if (Math.floor(A.t * 1.5) > n0 && A.t < A.dur) beep(1568, 0.04, 'triangle'); // dzyń – łyżka
  if (A.t < A.dur) return;
  S.lunch = null; S.q.babcia = 5; S.stars++;
  jingle();
  say(L('lunchDone'), () => { hud(); checkWin(); });
}

// ---------- WYCIECZKA NAD MORZE ----------

// Helenka dostała monetę na plaży (ls – teksty tej chwili). Kiedy ma już wszystkie monety
// potrzebne na lody, dopisujemy, że czas iść do budki z lodami.
function coinGot(ls) {
  if (beachCoins() >= ICE_NEED) ls.push(...L('coinsAll'));
  return ls;
}

// MAMA NA PLAŻY: najpierw prosi o muszelki, a za nie daje monetę i prosi o bursztyn z płycizny
// (za niego też daje monetę). Jeśli Helenka już coś znalazła, mama od razu dziękuje.
function mamaBeach() {
  const S = G.S, q = S.q, ls = [];
  let paid = false;
  if (q.muszelki === 0) { q.muszelki = 1; ls.push(...L('mamaShells')); }
  if (q.muszelki === 1 && allShells()) {
    S.inv.shell -= SHELL_NEED; S.inv.coin++; q.muszelki = 2; q.bursztyn = 1; paid = true;
    ls.push(...L('mamaShellsDone'), ...L('mamaAmber'));
  }
  if (q.bursztyn === 1 && S.inv.amber) {
    S.inv.amber = 0; S.inv.coin++; q.bursztyn = 2; paid = true;
    ls.push(...L('mamaAmberDone'));
  }
  if (paid) { jingle(); coinGot(ls); }
  if (!ls.length) {
    const key = q.muszelki === 1 ? 'mamaShellsProgress' : q.bursztyn === 1 ? 'mamaAmberProgress' : q.lody === 1 ? 'iceTata' : 'mamaSea';
    ls.push(...L(key));
  }
  say(ls, hud);
}

// BUDKA Z LODAMI na molo (BEACH.kiosk w maps.js): za monety zarobione na plaży Helenka kupuje
// lody dla siebie, mamy i taty (ICE_NEED w items.js; jedne lody to jedna moneta).
export function iceShop() {
  const S = G.S;
  beep(440, 0.08, 'triangle');
  if (S.q.lody === 1) return say(L('iceCarry'));
  if (S.q.lody === 2) return say(L('iceAfter'));
  if (beachCoins() < ICE_NEED || S.inv.coin < ICE_NEED) return say(L('iceHello'));
  S.inv.coin -= ICE_NEED; S.inv.ice = ICE_NEED; S.q.lody = 1;
  beep(988, 0.08); setTimeout(() => beep(1318, 0.12), 90); // dzyń – płacimy
  say(L('iceBuy'), hud);
}

// LODY dla mamy albo taty (who). Kiedy oboje mają już swoje, mama rozkłada ręcznik
// (BEACH.towel w maps.js) i cała rodzina je lody (zegar tickPicnic, rysunek w js/render.js).
function giveIce(who) {
  const S = G.S, other = who === 'mama' ? 'tata' : 'mama';
  S.inv.ice--; S.iceFor[who] = true;
  beep(784, 0.08); setTimeout(() => beep(1046, 0.12), 90);
  if (!S.iceFor[other]) return say([...L(who + 'Ice'), ...L(other === 'mama' ? 'iceMama' : 'iceTata')], hud);
  jingle();
  say([...L(who + 'Ice'), ...L('picnicStart')], () => { S.picnic = { t: 0, dur: PICNIC_TIME }; hud(); });
}

// Zegar pikniku (części: PICNIC w config.js): szelest rozwijanego ręcznika, hop – wszyscy siadają,
// liz, liz – jedzą lody, a na końcu gwiazdka i pora wracać Opelkiem do domu.
export function tickPicnic(dt) {
  const S = G.S, A = S.picnic;
  if (!A) return;
  const u0 = A.t / A.dur, n0 = Math.floor(A.t * 1.5), r0 = Math.floor(A.t * 8);
  A.t += dt;
  const u = A.t / A.dur;
  if (u < PICNIC.unroll && Math.floor(A.t * 8) > r0) beep(180 + (r0 % 2) * 40, 0.04, 'triangle'); // szuru – ręcznik
  if (u0 < PICNIC.sit && u >= PICNIC.sit) { beep(523, 0.08, 'triangle'); setTimeout(() => beep(659, 0.1, 'triangle'), 90); } // hop!
  if (u > PICNIC.sit && u < PICNIC.done && Math.floor(A.t * 1.5) > n0) beep(1318 + (n0 % 3) * 120, 0.05, 'triangle'); // liz, liz
  if (u < 1) return;
  S.picnic = null; S.inv.ice = 0; S.q.lody = 2; S.stars++; G.needRelease = true;
  jingle();
  say(L('picnicDone'), () => { S.q.plaza = 3; hud(); checkWin(); }); // mama i tata idą do Opelka
}

// ---------- WIGILIA U WUJKA ERNESTA ----------

// CHOINKA (XMAS.tree): Helenka wiesza na niej bombki znalezione w domu. Kiedy wiszą wszystkie,
// tata (XMAS.lifter) podnosi ją do czubka i Helenka zakłada gwiazdę (animacja w js/render.js).
export function tree() {
  const S = G.S, q = S.q;
  if (q.choinka === 2) { beep(440, 0.08, 'triangle'); return say(L(q.wiktoria === 4 ? 'treeGifts' : 'treeDone')); }
  if (!q.choinka) { beep(440, 0.08, 'triangle'); return say(L('treeLook')); }
  if (!S.inv.bauble) { beep(440, 0.08, 'triangle'); return say(L('treeNeed')); }
  S.tree = Math.min(BAUBLE_NEED, S.tree + S.inv.bauble); S.inv.bauble = 0;
  beep(1318, 0.06, 'triangle'); setTimeout(() => beep(1568, 0.08, 'triangle'), 90); // dzyń, dzyń
  if (S.tree < BAUBLE_NEED) return say(L('treeHang'), hud);
  jingle();
  say([...L('treeHang'), ...L('treeAll')], startLift);
}

// Tata podchodzi… a właściwie od razu podnosi Helenkę: stoi przy choince (NPCS w items.js).
function startLift() {
  const S = G.S;
  const n = NPCS.find(n => n.id === XMAS.lifter && n.map === S.map && !npcHidden(n));
  if (!n) return finishTree();
  S.lift = { t: 0, dur: LIFT_TIME, n };
  beep(523, 0.1, 'triangle'); setTimeout(() => beep(784, 0.14, 'triangle'), 120); // hop!
  hud();
}

// Zegar podnoszenia (części: LIFT w config.js): gwiazda leci na czubek, zapalają się lampki,
// a na końcu tata stawia Helenkę z powrotem na podłodze.
export function tickLift(dt) {
  const S = G.S, A = S.lift;
  if (!A) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur, on = LIFT.place + LIFT.fly;
  if (u0 < LIFT.place && u >= LIFT.place) beep(988, 0.08, 'triangle'); // fiuu – gwiazda leci
  if (u0 < on && u >= on) [1046, 1318, 1568, 2093].forEach((f, i) => setTimeout(() => beep(f, 0.08, 'triangle'), i * 70)); // lampki!
  if (u < 1) return;
  S.lift = null; G.needRelease = true;
  finishTree();
}

// Choinka ubrana: gwiazdka w nagrodę, a potem wszyscy idą rzucać się śnieżkami do ogrodu.
function finishTree() {
  const S = G.S;
  S.q.choinka = 2; S.stars++;
  jingle();
  say(L('treeStar'), () => { S.q.wiktoria = 3; S.q.sniezki = 1; hud(); checkWin(); });
}

// CIEPŁE UBRANIA: drzwi z `warm` (DOORS w maps.js) prowadzą na mróz. Za pierwszym razem trzeba mieć
// czapkę, szalik i rękawiczki (CLOTHES w items.js), potem Helenka ubiera się przy drzwiach (animacja).
export function dressUp() {
  const S = G.S;
  if (!S.warmKit && !CLOTHES.every(k => S.inv[k])) {
    beep(660, 0.1, 'triangle'); setTimeout(() => beep(880, 0.14, 'triangle'), 120);
    return say(L('needWarm'));
  }
  const first = !S.warmKit;
  if (first) { for (const k of CLOTHES) S.inv[k] = 0; S.warmKit = true; }
  S.dress = { t: 0, dur: DRESS_TIME, first };
  beep(523, 0.08, 'triangle');
  hud();
}

// Zegar ubierania (części: DRESS w config.js): szur – czapka, szur – szalik, szur – rękawiczki, hop!
export function tickDress(dt) {
  const S = G.S, A = S.dress;
  if (!A) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur, now = p => u0 < p && u >= p;
  [DRESS.cap, DRESS.scarf, DRESS.mitts].forEach((p, i) => { if (now(p)) beep(392 + i * 98, 0.06, 'triangle'); });
  if (now(DRESS.hop)) jingle();
  if (u < 1) return;
  S.dress = null; S.warm = true; S.dir = 'down'; G.needRelease = true;
  hud();
  if (A.first) say(L('dressFirst'));
  else toast(TOAST.dress);
}

// Drzwi z `undress`: w ciepłym domu Helenka zdejmuje ciepłe ubrania (śnieżki topnieją).
export function undress() {
  const S = G.S;
  if (!S.warm) return;
  S.warm = false; S.inv.snowball = 0;
  toast(TOAST.undress);
  hud();
}

// ZASPA (XMAS.pile): w czasie bitwy na śnieżki Helenka lepi z niej śnieżkę (najwyżej SNOW_MAX naraz).
export function snowPile() {
  const S = G.S;
  if (S.q.wiktoria !== 3) { beep(440, 0.08, 'triangle'); return say(L('snowPile')); }
  if (S.inv.snowball >= SNOW_MAX) { beep(440, 0.08, 'triangle'); return say(L('snowFull')); }
  S.inv.snowball++;
  beep(294, 0.05, 'triangle'); setTimeout(() => beep(349, 0.06, 'triangle'), 80); // chrup, chrup
  toast(fill(TOAST.snowball, vars()));
  G.needRelease = true;
  hud();
}

// BITWA NA ŚNIEŻKI: Helenka rzuca śnieżką w postać npc, a ta odrzuca (animacja w js/render.js).
function snowTarget(npc) {
  const S = G.S;
  if (!S.inv.snowball) { beep(440, 0.08, 'triangle'); return say(L(npc.id + 'Snow')); }
  S.inv.snowball--;
  S.throw = { t: 0, dur: THROW_TIME, n: npc };
  beep(880, 0.05, 'triangle'); // fiuu
  hud();
}

// Zegar rzutu (części: THROW w config.js). Kiedy trafione są wszystkie osoby z XMAS.snow,
// Helenka wygrywa bitwę i dostaje gwiazdkę, a ciocia woła na wigilijną kolację.
export function tickThrow(dt) {
  const S = G.S, A = S.throw;
  if (!A) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur, now = p => u0 < p && u >= p;
  if (now(THROW.hit) || now(THROW.home)) beep(196, 0.1, 'triangle'); // plask!
  if (now(THROW.back)) beep(880, 0.05, 'triangle');                 // fiuu – leci z powrotem
  if (u < 1) return;
  S.throw = null; G.needRelease = true;
  const id = A.n.id;
  if (S.hits[id]) return say(L('snowAgain'), hud);
  S.hits[id] = true;
  if (!XMAS.snow.every(k => S.hits[k])) return say(L(id + 'Hit'), hud);
  S.stars++; S.inv.snowball = 0; S.q.sniezki = 2;
  jingle();
  say([...L(id + 'Hit'), ...L('snowDone')], () => { S.q.wiktoria = 4; hud(); checkWin(); });
}

// STÓŁ WIGILIJNY (XMAS.table, albo wolne krzesło XMAS.seat): kolacja zaczyna się po pierwszej gwiazdce.
export function supper() {
  const S = G.S, w = S.q.wiktoria;
  beep(440, 0.08, 'triangle');
  if (w > 4) return say(L('supperAfter'));
  if (w < 4) return say(L('tableWait'));
  say(L('supperStart'), () => { S.supper = { t: 0, dur: SUPPER_TIME }; });
}

// Zegar kolacji: łyżki stukają o talerze, a na końcu gwiazdka, prezenty i pora wracać do domu.
export function tickSupper(dt) {
  const S = G.S, A = S.supper;
  if (!A) return;
  const n0 = Math.floor(A.t * 1.5);
  A.t += dt;
  if (Math.floor(A.t * 1.5) > n0 && A.t < A.dur) beep(1568, 0.04, 'triangle'); // dzyń – łyżka
  if (A.t < A.dur) return;
  S.supper = null; S.stars++; G.needRelease = true;
  jingle();
  say(L('supperDone'), () => { S.q.wiktoria = 5; hud(); checkWin(); });
}
