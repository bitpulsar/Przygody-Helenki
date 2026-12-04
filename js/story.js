// FABUŁA: co się dzieje przy rozmowie z postaciami, zabawie i otwieraniu skrzyni.
import { G } from './state.js';
import { WEAR_TIME, WEAR } from './config.js';
import { TOTAL_STARS, FLOWERS_NEEDED, NAMES, SHELVES, STOCK, KIDS, LIKE_MAX, OREO_PACK } from './data/items.js';
import { TOYS } from './data/rides.js';
import { lines } from './data/dialogs.js';
import { say, hud, toast, ending, vars } from './ui.js';
import { beep, jingle } from './audio.js';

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
      else say(L('mamaAfter'));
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

export function checkWin() {
  // Do teleskopu potrzebne są też prezenty od dzieci (szkiełko i mapa nieba).
  if (G.S.inv.telescope && allGifts() && G.S.stars >= TOTAL_STARS && !G.ended) say(L('win'), ending);
}
