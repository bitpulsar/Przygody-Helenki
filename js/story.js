// FABUŁA: co się dzieje przy rozmowie z postaciami, zabawie i otwieraniu skrzyni.
import { G } from './state.js';
import { WEAR_TIME, WEAR, WASH_TIME, DRY_TIME, SLEEP_TIME } from './config.js';
import { TOTAL_STARS, FLOWERS_NEEDED, NAMES, SHELVES, STOCK, TOWELS, KIDS, LIKE_MAX, OREO_PACK } from './data/items.js';
import { TOYS } from './data/rides.js';
import { lines } from './data/dialogs.js';
import { say, hud, toast, ending, vars } from './ui.js';
import { beep, jingle } from './audio.js';
import { duckMusic } from './music.js';

const L = key => lines(key, vars());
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
      if (S.q.mama === 0) { S.q.mama = 1; say(L('mamaStart'), hud); }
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
      // Po zakupach: wieczorna kąpiel
      else if (S.q.mycie === 0) { S.q.mycie = 1; say(L('mamaWash'), hud); }
      else if (S.q.mycie === 1) say(L('mamaWashWait'));
      else if (S.q.mycie === 2) say(L('mamaWashWet'));
      else if (S.q.mycie === 3) {
        S.q.mycie = 4; S.stars++;
        jingle(); say(L('mamaWashDone'), () => { hud(); checkWin(); });
      }
      else say(L(S.night ? 'mamaNight' : 'mamaAfter'));
      break;

    // Pani kasjerka w Aldiku: za monetę pakuje banany i mleko do siatki.
    case 'kasjerka':
      if (S.q.zakupy === 1 && S.inv.banana && S.inv.milk && S.inv.coin) {
        S.inv.banana = 0; S.inv.milk = 0; S.inv.coin = 0; S.inv.bag = 1; S.q.zakupy = 2;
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
// (x, y) – kafelek wieszaka.
export function hanger(x, y) {
  const S = G.S;
  if (S.pack) { beep(440, 0.08, 'triangle'); return say(L('packEmpty')); }
  S.wear = { t: 0, dur: WEAR_TIME, x, y };
  beep(523, 0.08, 'triangle');
}

// Bez plecaka Helenka nie wyjdzie na dwór: mama woła z kuchni na górze.
export function forgotPack() {
  beep(660, 0.1, 'triangle'); setTimeout(() => beep(880, 0.14, 'triangle'), 120);
  say(L('packForgot'));
}

// Zegar zakładania plecaka: dźwięki na początku kolejnych części, a na końcu Helenka jest gotowa.
export function tickWear(dt) {
  const S = G.S, A = S.wear;
  if (!A) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur, now = p => u0 < p && u >= p;
  if (now(WEAR.down)) beep(392, 0.08, 'triangle');                                  // hop, z wieszaka
  if (now(WEAR.back)) { beep(262, 0.06); setTimeout(() => beep(330, 0.06), 110); } // szelki: klik, klik
  if (now(WEAR.hop)) jingle();
  if (u < 1) return;
  S.wear = null; S.pack = true; S.dir = 'down';
  hud(); // w panelu pojawia się plecak
  say(L('packReady'));
}

// KĄPIEL: Helenka wchodzi do wanny albo pod prysznic (animacja w js/render.js).
// kind – 'bath' albo 'shower' (WASH w maps.js); (x, y) – kafelek wanny lub prysznica.
// Kąpać się można zawsze, ale do zadania mamy liczy się dopiero kąpiel po jej prośbie.
export function wash(kind, x, y) {
  const S = G.S;
  if (S.wet) { beep(440, 0.08, 'triangle'); return say(L('washAgain')); }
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
  S.dry = null; S.wet = false; S.dir = 'down';
  const ls = L('towelDry');
  if (S.q.mycie === 2) { S.q.mycie = 3; ls.push(...L('towelBack')); }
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
export function look(key) {
  if (key === 'mic') jingle(); else beep(440, 0.08, 'triangle');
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

// Wszystko zebrane: Helenka patrzy przez teleskop w niebo i zapada noc. Teraz trzeba iść spać.
export function checkWin() {
  const S = G.S;
  // Do teleskopu potrzebne są też prezenty od dzieci (szkiełko i mapa nieba).
  if (!S.inv.telescope || !allGifts() || S.stars < TOTAL_STARS || S.night) return;
  S.night = true;
  jingle();
  say(L('win'), hud);
}

// ŁÓŻECZKO Helenki: w dzień tylko je oglądamy, w nocy Helenka kładzie się spać i gra się kończy.
// Spać można dopiero po wieczornej kąpieli (zadanie mamy).
// (x, y) – górny kafelek łóżeczka (z poduszką).
export function bed(x, y) {
  const S = G.S;
  beep(440, 0.08, 'triangle');
  if (!S.night) return say(L('bedDay'));
  if (S.q.mycie < 3) return say(L('bedBathFirst')); // przed snem trzeba się wykąpać i wytrzeć
  if (S.wet) return say(L('washAgain'));
  S.sleep = { t: 0, dur: SLEEP_TIME, x, y, go: false };
  say(L('sleepStart'), () => { S.sleep.go = true; duckMusic(SLEEP_TIME + 0.5); });
}

// Zegar zasypiania: kołysanka, ekran ciemnieje, a na końcu sen, czyli ekran końcowy.
export function tickSleep(dt) {
  const A = G.S.sleep;
  if (!A || !A.go || G.ended) return;
  const u0 = A.t / A.dur;
  A.t += dt;
  const u = A.t / A.dur;
  [[0.05, 784], [0.22, 659], [0.39, 587], [0.56, 523]].forEach(([p, f]) => { if (u0 < p && u >= p) beep(f, 0.5, 'triangle'); });
  if (u >= 1) ending();
}
