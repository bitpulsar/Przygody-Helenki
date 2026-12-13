// Rysowanie klatki: mapa, zabawki, przedmioty, postacie, bohaterka.
import { TS, VW, VH, WEAR, HANG, BRUSH, PICNIC, DRESS, LIFT, THROW } from './config.js';
import { G, map, tile, npcHidden, npcWaiting, carParked, evening } from './state.js';
import { NPCS, KIDS, LIKE_MAX, FORT_NEED } from './data/items.js';
import { OPELEK, BEACH, XMAS } from './data/maps.js';
import { drawTile, tub, car, fortPic, xmasTree, TREE_STAR, glowTile, candle } from './tiles.js';
import { drawToys, ridePose } from './rides.js';
import {
  blit, shade, person, personCheer, personReach, personSit, personPal, ANIM, ITEM, IPAL, NPC_LOOK, HEART, PACK, PACK_PAL,
  WARM_PAL,
} from './sprites.js';

const LOVE = { h: '#ff4f86' }, NOLOVE = { h: '#ffffff88' };

// Pani z Aldika trzyma Helenkę na rękach: Helenka łagodnie przechodzi do niej, podskakuje i wraca.
function hugPose() {
  const S = G.S, H = S.hug;
  if (!H) return null;
  const u = Math.min(1, H.t / H.dur), k = Math.min(1, Math.min(u, 1 - u) / 0.18);
  const bx = S.x * TS + 2, by = S.y * TS - 1;
  const tx = H.n.x * TS + 9, ty = H.n.y * TS - 8 - Math.abs(Math.sin(H.t * 4)) * 2;
  return { px: bx + (tx - bx) * k, py: by + (ty - by) * k, dir: 'down', k };
}

// Helenka podnosi gwiazdkę nad głowę. hx, hy – zwykłe miejsce bohaterki na ekranie.
// Gwiazdka wznosi się z rąk, świeci i błyska, a na koniec odlatuje w górę.
const GLOW = '#ffd23f', SHINE = '#fff6c2', WHITE_STAR = { y: SHINE };
function getStar(hx, hy) {
  const A = G.S.get, u = A.t / A.dur;
  const up = Math.min(1, u / 0.15);                  // wznoszenie
  const away = Math.max(0, (u - 0.82) / 0.18);       // odlot
  const bob = up < 1 ? 0 : Math.round(Math.sin(A.t * 5));
  return {
    x: hx + 2, y: Math.round(hy - 7 + (1 - up) * 12 - away * away * 34) + bob,
    k: up * (1 - away), // siła blasku
    t: A.t, away,
  };
}
// Za Helenką: poświata i obracające się promienie.
function drawGetBack(cx, hx, hy) {
  const s = getStar(hx, hy), mx = s.x + 4, my = s.y + 3;
  if (s.k <= 0) return;
  const g = cx.createRadialGradient(mx, my, 0, mx, my, 18);
  g.addColorStop(0, 'rgba(255,230,120,' + 0.55 * s.k + ')');
  g.addColorStop(1, 'rgba(255,210,63,0)');
  cx.fillStyle = g;
  cx.fillRect(mx - 18, my - 18, 36, 36);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + s.t * 1.4;
    const len = 9 + 4 * Math.sin(s.t * 7 + i * 1.7);
    cx.globalAlpha = s.k * (i % 2 ? 0.55 : 0.9);
    cx.fillStyle = i % 2 ? SHINE : GLOW;
    for (let r = 7; r < 7 + len; r++)
      cx.fillRect(Math.round(mx + Math.cos(a) * r), Math.round(my + Math.sin(a) * r), 1, 1);
  }
  cx.globalAlpha = 1;
}
// Migające iskierki krążące wokół punktu (mx, my); k – jasność, r0 – odległość od środka.
function sparkles(cx, mx, my, t, k, r0 = 14) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4 - t * 2;
    const r = r0 + 2 * Math.sin(t * 4 + i);
    const px = Math.round(mx + Math.cos(a) * r), py = Math.round(my + Math.sin(a) * r);
    const ph = (t * 2.5 + i * 0.37) % 1;
    cx.globalAlpha = k;
    cx.fillStyle = '#fff';
    cx.fillRect(px, py, 1, 1);
    if (ph < 0.5) { // iskierka w kształcie plusa
      cx.fillStyle = SHINE;
      cx.fillRect(px - 1, py, 1, 1); cx.fillRect(px + 1, py, 1, 1);
      cx.fillRect(px, py - 1, 1, 1); cx.fillRect(px, py + 1, 1, 1);
    }
  }
  cx.globalAlpha = 1;
}
// Przed Helenką: gwiazdka (na początku błyska na biało) i migające iskierki.
function drawGetFront(cx, hx, hy) {
  const s = getStar(hx, hy), mx = s.x + 4, my = s.y + 3;
  const blink = s.t > 0.24 && s.t < 0.6 && Math.floor(s.t * 14) % 2;
  cx.globalAlpha = 1 - s.away;
  blit(cx, ITEM.star, s.x, s.y, blink ? WHITE_STAR : IPAL);
  sparkles(cx, mx, my, s.t, s.k);
}

// Helenka zakłada plecak (części animacji: WEAR w config.js). Stoi tyłem pod wieszakiem:
// sięga na palcach, plecak zjeżdża jej na plecy, Helenka poprawia szelki, odwraca się
// do nas i dwa razy podskakuje z radości. hx, hy – zwykłe miejsce bohaterki na ekranie.
const ease = k => k * k * (3 - 2 * k);
function drawWear(cx, hx, hy, camX, camY) {
  const A = G.S.wear, u = A.t / A.dur, c = G.cfg, pal = personPal(c);
  const x0 = A.x * TS - camX + 3, y0 = A.y * TS - camY + 5; // plecak na wieszaku (jak w tiles.js)
  const x1 = hx + 1, y1 = hy + 7;                           // plecak na plecach (jak PACK_ON.up)
  if (u < WEAR.down) {
    blit(cx, personReach(c), hx - 1, hy - 3, pal);
    blit(cx, PACK, x0, y0 - (u > WEAR.down * 0.6 ? 1 : 0), PACK_PAL); // zdejmuje z haczyka
  } else if (u < WEAR.back) {
    const k = ease((u - WEAR.down) / (WEAR.back - WEAR.down));
    if (k < 0.5) blit(cx, personReach(c), hx - 1, hy - 3 + Math.round(k * 2), pal);
    else blit(cx, person('up', 0, c), hx, hy, pal);
    blit(cx, PACK, Math.round(x0 + (x1 - x0) * k), Math.round(y0 - 1 + (y1 - y0 + 1) * k), PACK_PAL);
  } else if (u < WEAR.turn) {
    const w = Math.floor((u - WEAR.back) * A.dur * 10) % 4; // kołysze się, żeby szelki dobrze leżały
    blit(cx, person('up', 0, c, true), hx + [0, -1, 0, 1][w], hy - (w % 2), pal);
  } else if (u < WEAR.hop) {
    blit(cx, person('right', 0, c, true), hx, hy, pal);
  } else {
    const h = (u - WEAR.hop) / (1 - WEAR.hop);
    const jump = Math.abs(Math.sin(h * Math.PI * 2)), up = Math.round(jump * 4);
    if (jump > 0.25) blit(cx, personCheer(c, true), hx - 1, hy - 2 - up, pal);
    else blit(cx, person('down', 0, c, true), hx, hy - up, pal);
    sparkles(cx, hx + 6, hy + 6 - up, A.t, Math.min(1, (1 - h) / 0.3), 12);
  }
}

// Helenka odwiesza plecak przed kąpielą (części: HANG w config.js). Stoi tyłem pod wieszakiem:
// zsuwa szelki, unosi plecak na palcach, zawiesza go na haczyku i odwraca się do nas.
function drawHang(cx, hx, hy, camX, camY) {
  const A = G.S.wear, u = A.t / A.dur, c = G.cfg, pal = personPal(c);
  const x0 = A.x * TS - camX + 3, y0 = A.y * TS - camY + 5; // plecak na wieszaku (jak w tiles.js)
  const x1 = hx + 1, y1 = hy + 7;                           // plecak na plecach (jak PACK_ON.up)
  if (u < HANG.lift) {
    const w = Math.floor(A.t * 10) % 4; // kołysze się i zsuwa szelki z ramion
    blit(cx, person('up', 0, c, true), hx + [0, -1, 0, 1][w], hy - (w % 2), pal);
  } else if (u < HANG.hook) {
    const k = ease((u - HANG.lift) / (HANG.hook - HANG.lift));
    blit(cx, personReach(c), hx - 1, hy - 2 - Math.round(k), pal); // wspina się na palce
    blit(cx, PACK, Math.round(x1 + (x0 - x1) * k), Math.round(y1 + (y0 - 1 - y1) * k), PACK_PAL);
  } else if (u < HANG.turn) {
    blit(cx, personReach(c), hx - 1, hy - 3, pal);
    blit(cx, PACK, x0, y0 - (u < HANG.hook + 0.06 ? 1 : 0), PACK_PAL); // hop, na haczyk
  } else {
    blit(cx, person('down', 0, c), hx, hy, pal);
    blit(cx, PACK, x0, y0, PACK_PAL);
  }
}

// Postać idąca z kafelka a na kafelek b (u – jaka część drogi za nią); fr – która nóżka.
function drawWalker(cx, camX, camY, [ax, ay], [bx, by], u, dir, fr, look) {
  const X = Math.round((ax + (bx - ax) * u) * TS) - camX, Y = Math.round((ay + (by - ay) * u) * TS) - camY;
  cx.fillStyle = '#0003';
  cx.fillRect(X + 3, Y + 14, 10, 2);
  blit(cx, person(dir, fr, look.cfg), X + 2, Y - 1 - fr, look.pal, dir === 'left');
}

// Tata w piżamie: idzie z sypialni do Helenki i z powrotem (S.dad, zegar w js/story.js).
function drawDad(cx, camX, camY) {
  const A = G.S.dad, n = A.path.length - 1;
  const fr = A.i < n ? Math.floor((A.i + A.t) * 2) % 2 : 0; // przebiera nogami tylko w drodze
  drawWalker(cx, camX, camY, A.path[A.i], A.path[Math.min(A.i + 1, n)], A.t, A.dir, fr, NPC_LOOK.tata);
}

// Tata (już w kurtce) odprowadza Helenkę spod Opelka pod drzwi przedszkola i wraca do auta
// (S.escort, zegar w js/story.js).
function drawEscort(cx, camX, camY) {
  const T = G.S.escort.tata;
  if (!T) return;
  const fr = T.walk ? Math.floor(G.clock * 6) % 2 : 0;
  drawWalker(cx, camX, camY, T.a, T.b, T.u, T.dir, fr, NPC_LOOK.tataP);
}

// KĄPIEL: Helenka wskakuje do wanny albo pod prysznic, a na końcu wyskakuje z powrotem.
function washPose() {
  const S = G.S, A = S.bath;
  if (!A) return null;
  const u = Math.min(1, A.t / A.dur), k = ease(Math.min(1, Math.min(u, 1 - u) / 0.15));
  const bx = S.x * TS + 2, by = S.y * TS - 1;
  const bath = A.kind === 'bath';
  const tx = A.x * TS + (bath ? 10 : 2), ty = A.y * TS + (bath ? -4 : -1); // w wannie siedzi na środku
  return { px: bx + (tx - bx) * k, py: by + (ty - by) * k - Math.sin(k * Math.PI) * 5, dir: 'down', k };
}
// Bańka mydlana 4×3.
function bubble(cx, x, y) {
  cx.fillRect(x + 1, y, 2, 1); cx.fillRect(x, y + 1, 1, 1); cx.fillRect(x + 3, y + 1, 1, 1); cx.fillRect(x + 1, y + 2, 2, 1);
}
// Na Helence: piana w wannie albo krople spod prysznica, a nad nią lecą bańki.
function drawWash(cx, hx, hy, k, camX, camY) {
  const A = G.S.bath, X = A.x * TS - camX, Y = A.y * TS - camY, t = A.t;
  if (A.kind === 'bath') tub(cx, X, Y, X, 32, true, t);
  else if (k > 0.8)
    for (let i = 0; i < 12; i++) { // woda leci ze słuchawki prysznica
      const ph = (t * 2.4 + i * 0.29) % 1;
      cx.fillStyle = i % 3 ? '#8fd3ff' : '#c9ecff';
      cx.fillRect(X + 4 + (i * 5) % 9, Y - 6 + Math.round(ph * 20), 1, 2);
    }
  if (k < 0.8) return;
  cx.fillStyle = '#ffffff';
  for (let i = 0; i < 4; i++) {
    const ph = (t * 0.8 + i / 4) % 1;
    cx.globalAlpha = 1 - ph;
    bubble(cx, hx + 4 + Math.round(Math.sin(t * 3 + i * 2) * 8), hy + 4 - Math.round(ph * 16));
  }
  cx.globalAlpha = 1;
}
// Helenka wyciera głowę ręcznikiem: ręcznik jeździ w lewo i w prawo.
function drawDry(cx, hx, hy) {
  const A = G.S.dry, R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(a, b, w, h); };
  blit(cx, person('down', 0, G.cfg, G.S.pack), hx, hy, personPal(G.cfg));
  const w = Math.round(Math.sin(A.t * 16) * 2);
  R(A.col, hx + w, hy - 1, 12, 4); R(shade(A.col, 0.82), hx + w, hy + 3, 12, 1);
  R(A.col, hx - 1 + w, hy + 2, 2, 7); R(A.col, hx + 11 + w, hy + 2, 2, 7); // końce ręcznika zwisają
  sparkles(cx, hx + 6, hy + 4, A.t, Math.min(1, A.t / A.dur * 2), 11);
}
// MYCIE ZĘBÓW (części: BRUSH w config.js): Helenka stoi przodem do nas, niebieska szczoteczka
// jeździ przy buzi, a z piany z pasty lecą bańki. Po płukaniu ząbki lśnią i dookoła migają iskierki.
// Szczoteczka jest taka sama jak ta w kubeczku na umywalce (js/tiles.js).
function drawBrush(cx, hx, hy) {
  const A = G.S.brush, u = Math.min(1, A.t / A.dur), R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(a, b, w, h); };
  blit(cx, person('down', 0, G.cfg, G.S.pack), hx, hy, personPal(G.cfg));
  if (u < BRUSH.rinse) {
    const w = Math.round(Math.sin(A.t * 18) * 1.5); // szoru, szoru: w lewo i w prawo
    R('#ffffff', hx + 4, hy + 6, 4, 2);              // piana z pasty na buzi
    R('#4aa3f0', hx + 5 + w, hy + 7, 7, 1);          // rączka szczoteczki
    R('#e8f6ff', hx + 4 + w, hy + 6, 3, 1);          // włosie
    R(G.cfg.skin, hx + 11 + w, hy + 7, 2, 2);        // dłoń trzyma szczoteczkę
    cx.fillStyle = '#ffffff';
    for (let i = 0; i < 3; i++) { // bańki z piany lecą do góry
      const ph = (A.t * 0.9 + i / 3) % 1;
      cx.globalAlpha = 1 - ph;
      bubble(cx, hx + 2 + i * 3 + Math.round(Math.sin(A.t * 3 + i * 2) * 3), hy + 3 - Math.round(ph * 14));
    }
    cx.globalAlpha = 1;
    return;
  }
  if (Math.floor(A.t * 6) % 2) R('#ffffff', hx + 5, hy + 6, 2, 1); // błysk czystych ząbków
  sparkles(cx, hx + 6, hy + 6, A.t, Math.min(1, (u - BRUSH.rinse) / 0.06), 10);
}
// Mokra Helenka: z włosów kapią krople.
function drips(cx, hx, hy) {
  cx.fillStyle = '#4aa3f0';
  for (let i = 0; i < 3; i++) {
    const ph = (G.clock * 1.4 + i / 3) % 1;
    cx.globalAlpha = 1 - ph;
    cx.fillRect(hx + [0, 11, 5][i], hy + 4 + Math.round(ph * 11), 1, 2);
  }
  cx.globalAlpha = 1;
}

// OPELEK: stoi na swoim miejscu, a kiedy jedzie (S.drive, zegar w js/story.js),
// najpierw zjeżdża z chodnika na jezdnię i odjeżdża w prawo (out),
// a na nowej mapie przyjeżdża z lewej i parkuje na chodniku (in). W oknach widać Helenkę i tatę.
function driveOffset(A) {
  const u = Math.min(1, A.t / A.dur), far = 18 * TS;
  if (A.phase !== 'in') return u < 0.2 ? [0, TS * ease(u / 0.2)] : [((u - 0.2) / 0.8) ** 2 * far, TS];
  return u < 0.8 ? [-((1 - u / 0.8) ** 2) * far, TS] : [0, TS * (1 - ease((u - 0.8) / 0.2))];
}
// Kierowca siedzi z przodu (tata albo mama), Helenka z tyłu – chyba że tata odjeżdża sam (alone).
function drawCar(cx, camX, camY) {
  const S = G.S, sp = OPELEK.spots[S.map], A = S.drive;
  if (!sp || !carParked(S.map)) return;
  const [dx, dy] = A ? driveOffset(A) : [0, 0];
  const D = NPC_LOOK[A?.driver || 'tata'];
  const driver = { h: D.pal.h, s: D.pal.s, beard: D.cfg.beard, gl: D.cfg.gl && D.pal.g };
  const riders = A ? [A.alone ? null : { h: G.cfg.hair, s: G.cfg.skin }, driver] : [];
  car(cx, Math.round(sp.x * TS + dx) - camX, Math.round(sp.y * TS + dy) - camY, OPELEK.col, riders,
    A ? Math.floor(G.clock * 12) : 0);
}

// DOMEK Z PODUSZEK na dywanie u babci (kafelki ź). Kiedy Helenka siedzi w środku, wygląda z wejścia,
// a nad domkiem lecą serduszka.
function drawFort(cx, camX, camY) {
  const S = G.S, m = map();
  for (let y = 0; y < m.length; y++)
    for (let x = 0; x < m[y].length; x++) {
      if (m[y][x] !== 'ź' || tile(x - 1, y) === 'ź' || tile(x, y - 1) === 'ź') continue;
      const X = x * TS - camX, Y = y * TS - camY, A = S.inFort;
      fortPic(cx, X, Y, S.fort, FORT_NEED, G.clock, A ? { hair: G.cfg.hair, skin: G.cfg.skin } : null);
      if (!A) continue;
      for (let i = 0; i < 3; i++) {
        const ph = (A.t * 0.9 + i / 3) % 1;
        cx.globalAlpha = 1 - ph;
        blit(cx, HEART, Math.round(X + 13 + Math.sin((A.t + i) * 3) * 8), Math.round(Y - 2 - ph * 18), LOVE);
      }
      cx.globalAlpha = 1;
    }
}

// OBIAD u babci: na stole talerz zupy pomidorowej, której ubywa; łyżka jeździ do Helenki i z powrotem.
function drawLunch(cx, camX, camY) {
  const A = G.S.lunch;
  if (!A) return;
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  const X = A.x * TS - camX, Y = A.y * TS - camY, u = Math.min(1, A.t / A.dur);
  R('#ffffff', X + 3, Y + 5, 10, 6); R('#e3e8f0', X + 4, Y + 10, 8, 1);   // talerz
  const w = Math.round(8 * (1 - u));
  if (w > 0) { R('#e5603a', X + 4 + Math.floor((8 - w) / 2), Y + 6, w, 4); if (w > 3) R('#ffe08a', X + 7, Y + 7, 2, 1); }
  if (u < 0.8) // para nad gorącą zupą
    for (let i = 0; i < 3; i++) {
      const ph = (G.clock * 1.2 + i / 3) % 1;
      cx.globalAlpha = 1 - ph;
      R('#ffffff', X + 5 + i * 3 + Math.round(Math.sin(G.clock * 4 + i)), Math.round(Y + 3 - ph * 8), 1, 2);
    }
  cx.globalAlpha = 1;
  const sy = Math.round(Y + 7 + Math.sin(((A.t * 1.5) % 1) * Math.PI) * 11); // łyżka
  R('#c7ccd6', X + 10, sy, 3, 2); R('#8a8f99', X + 11, sy + 2, 1, 4);
  if (u > 0.8) blit(cx, HEART, X + 6, Math.round(Y - 4 - (u - 0.8) * 40), LOVE); // mniam!
}

// RYSOWANIE w sali Malinek: na stoliku leży kartka, malinka rośnie kropka po kropce,
// a czerwona kredka jeździ tam, gdzie właśnie powstaje kropka.
const BERRY = [ // [x, y, kolor] na kartce 10×8: najpierw listek, potem kuleczki malinki
  [5, 1, 'g'], [4, 1, 'g'], [6, 1, 'g'], [5, 2, 'g'],
  [3, 3, 'r'], [5, 3, 'v'], [7, 3, 'r'], [4, 3, 'v'], [6, 3, 'r'],
  [3, 4, 'v'], [4, 4, 'r'], [5, 4, 'r'], [6, 4, 'v'], [7, 4, 'r'],
  [3, 5, 'r'], [4, 5, 'v'], [5, 5, 'r'], [6, 5, 'r'], [7, 5, 'v'],
  [4, 6, 'r'], [5, 6, 'v'], [6, 6, 'r'], [5, 7, 'r'],
];
function drawPaint(cx, camX, camY) {
  const A = G.S.draw;
  if (!A) return;
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  const X = A.x * TS - camX + 3, Y = A.y * TS - camY + 2, u = Math.min(1, A.t / A.dur);
  R('#d9dee5', X, Y + 8, 10, 1); R('#ffffff', X, Y, 10, 8); // kartka
  const k = Math.min(BERRY.length, Math.floor(u * 1.15 * BERRY.length));
  for (let i = 0; i < k; i++) { const [a, b, c] = BERRY[i]; R(IPAL[c], X + a, Y + b, 1, 1); }
  if (u < 0.95) { // kredka w ręce Helenki
    const [a, b] = BERRY[Math.min(k, BERRY.length - 1)];
    const w = Math.round(Math.sin(A.t * 20));
    R('#e5484d', X + a + 1 + w, Y + b - 4, 2, 4); R('#ffffff', X + a + 1 + w, Y + b - 3, 2, 1); R('#8a1f2a', X + a + w, Y + b, 1, 1);
  }
  else blit(cx, HEART, X + 2, Math.round(Y - 4 - (u - 0.95) * 60), LOVE); // gotowe!
}

// LODY NA PLAŻY (S.picnic, części: PICNIC w config.js). Mama rozwija ręcznik w paski od prawej do lewej
// (rolka toczy się przed nią), a potem wszyscy siadają na nim (BEACH.seats w maps.js) i jedzą lody:
// gałka maleje, a co chwilę rożek wędruje do buzi. Na koniec nad ręcznikiem lecą serduszka.
const TOWEL = ['#1fb6a8', '#ffffff', '#ffd23f', '#ffffff', '#ff7eb6', '#ffffff']; // paski ręcznika
function drawPicnic(cx, camX, camY) {
  const S = G.S, A = S.picnic;
  if (!A || S.map !== BEACH.map) return;
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  const u = Math.min(1, A.t / A.dur), [tx, ty] = BEACH.towel;
  const X = tx * TS - camX, Y = ty * TS - camY, W = 3 * TS, H = 2 * TS;
  const k = ease(Math.min(1, u / PICNIC.unroll)), left = X + W - Math.round(W * k); // lewy brzeg rozwiniętej części
  const look = id => (id === 'hela' ? { cfg: G.cfg, pal: personPal(G.cfg) } : NPC_LOOK[id]);
  // ręcznik: paski w poprzek i frędzle na krótszych brzegach
  R('#0002', left + 1, Y + 3, X + W - left, H - 2);
  for (let i = 0; left + i * 4 < X + W; i++) {
    const a = Math.max(left, X + W - (i + 1) * 4);
    R(TOWEL[i % TOWEL.length], a, Y + 2, X + W - i * 4 - a, H - 4);
  }
  for (let i = 1; i < H - 4; i += 3) { R('#ffffff', X + W, Y + 2 + i, 1, 1); if (k >= 1) R('#ffffff', X - 1, Y + 2 + i, 1, 1); }
  if (u < PICNIC.sit) {
    if (k < 1) { R('#1a8f84', left - 2, Y + 1, 4, H - 2); R('#5fd6c9', left - 1, Y + 1, 1, H - 2); } // rolka
    // ręcznik rozwija ta osoba, która siedzi z prawej (mama): pcha rolkę przed sobą.
    // Pozostali jeszcze stoją tam, gdzie stali.
    const roller = BEACH.seats[BEACH.seats.length - 1][0], fr = k < 1 ? Math.floor(A.t * 8) % 2 : 0;
    for (const [id] of BEACH.seats) {
      const p = look(id);
      if (id === roller) blit(cx, person('left', fr, p.cfg), left - 1, Y - 4 - fr, p.pal, true);
      else if (id === 'hela') blit(cx, person(S.dir, 0, G.cfg, S.pack), S.x * TS - camX + 2, S.y * TS - camY - 1, p.pal, S.dir === 'left');
      else { const n = NPCS.find(n => n.id === id); blit(cx, person('down', 0, p.cfg), n.x * TS - camX + 2, n.y * TS - camY - 1, p.pal); }
    }
    return;
  }
  const e = Math.min(1, (u - PICNIC.sit) / (PICNIC.done - PICNIC.sit)); // ile lodów już zjedzonych
  BEACH.seats.forEach(([id, col], i) => {
    const p = look(id), sx = X + 2 + i * 16, sy = Y + 1;
    blit(cx, personSit(p.cfg), sx, sy, p.pal);
    if (e >= 1) return;
    const lick = Math.floor(A.t * 1.5 + i * 0.4) % 2, cy = sy + (lick ? 4 : 6); // rożek przy buzi albo niżej
    const h = Math.ceil(3 * Math.max(0, 1 - e / 0.75));                         // gałka maleje
    if (h) { R(col, sx + 8, cy + 3 - h, 4, h); if (h > 1) R('#ffffff99', sx + 8, cy + 3 - h, 1, 1); }
    const c = e < 0.75 ? 4 : Math.ceil(4 * (1 - e) / 0.25);                     // na końcu znika wafelek
    R('#d39a5a', sx + 8, cy + 3, 4, Math.min(2, c)); if (c > 2) R('#d39a5a', sx + 9, cy + 5, 2, c - 2);
    R('#a8703a', sx + 9, cy + 3, 1, 1);
    R(p.pal.s, sx + 9, cy + 6, 2, 2); // rączka trzyma rożek
  });
  if (u > PICNIC.done - 0.05) // mniam! serduszka nad ręcznikiem
    for (let i = 0; i < 3; i++) {
      const ph = (A.t * 0.9 + i / 3) % 1;
      cx.globalAlpha = 1 - ph;
      blit(cx, HEART, Math.round(X + 10 + i * 13 + Math.sin((A.t + i) * 3) * 3), Math.round(Y - 4 - ph * 16), LOVE);
    }
  cx.globalAlpha = 1;
}

// Mała dziewczynka nad morzem: płacze (spod oczu kapią łzy), dopóki Helenka nie odda jej piłki.
// Potem podrzuca piłkę obok siebie. (X, Y) – lewy górny róg jej postaci na ekranie.
function drawGirl(cx, X, Y) {
  if (G.S.q.pilka < 2) {
    cx.fillStyle = '#4aa3f0';
    for (const [i, ex] of [[0, 3], [1, 8]]) {
      const ph = (G.clock * 1.8 + i * 0.5) % 1;
      cx.globalAlpha = 1 - ph * 0.6;
      cx.fillRect(X + ex, Y + 5 + Math.round(ph * 5), 1, 2);
    }
    cx.globalAlpha = 1;
    return;
  }
  const hop = Math.abs(Math.sin(G.clock * 4)) * 7;
  cx.fillStyle = '#0003';
  cx.fillRect(X + 12, Y + 15, 7, 2);
  blit(cx, ITEM.beachball, X + 11, Math.round(Y + 7 - hop), IPAL);
}

// ---------- WIGILIA U WUJKA ERNESTA ----------

// Helenka w ciepłych ubraniach (czapka, szalik, rękawiczki), kiedy wyszła na śnieg.
const heroCfg = () => (G.S.warm ? { ...G.cfg, warm: true } : G.cfg);
// O ile pikseli postać jest wyższa od Helenki (cfg.tall w NPC_LOOK; tata, wujek Ernest, Wiktoria).
const tallOf = id => NPC_LOOK[id]?.cfg?.tall || 0;
// Na dworze u wujka (XMAS.outdoor) wszyscy mają czapki, szaliki i rękawiczki (kolory: WARM_PAL i pal postaci).
function outdoorLook(look) {
  if (!look.cfg || !XMAS.outdoor.includes(G.S.map)) return look;
  return { cfg: { ...look.cfg, warm: true }, pal: { ...WARM_PAL, ...look.pal } };
}
// Lewy górny kafelek obiektu z kafelków c na bieżącej mapie (albo null).
function anchor(c) {
  const m = map();
  for (let y = 0; y < m.length; y++) { const x = m[y].indexOf(c); if (x >= 0) return [x, y]; }
  return null;
}

// CHOINKA (rysunek: xmasTree w js/tiles.js). Gwiazda i lampki pojawiają się, kiedy Helenka założy gwiazdę
// na czubek, a prezenty – od pierwszej gwiazdki do kolacji. lightsOnly – wieczorem tylko to, co świeci.
function drawTree(cx, camX, camY, lightsOnly) {
  const S = G.S, A = S.lift;
  if (S.map !== XMAS.home) return;
  const a = anchor(XMAS.tree);
  if (!a) return;
  const done = S.q.choinka === 2 || (!!A && A.t / A.dur >= LIFT.place + LIFT.fly);
  xmasTree(cx, a[0] * TS - camX, a[1] * TS - camY, S.tree, done, done, S.q.wiktoria === 4, G.clock, lightsOnly);
}

// TATA PODNOSI HELENKĘ do czubka choinki (S.lift, części: LIFT w config.js): Helenka przenosi się
// nad głowę taty (XMAS.lifter stoi przy choince), gwiazda leci z jej rąk na czubek, a potem tata ją stawia.
function liftPose() {
  const S = G.S, A = S.lift;
  if (!A) return null;
  const u = Math.min(1, A.t / A.dur), k = ease(Math.min(1, Math.min(u, 1 - u) / 0.15));
  const bx = S.x * TS + 2, by = S.y * TS - 1;
  const tx = A.n.x * TS - 2, ty = A.n.y * TS - 15 - tallOf(A.n.id) - Math.round(Math.abs(Math.sin(A.t * 3)));
  return { px: bx + (tx - bx) * k, py: by + (ty - by) * k, dir: 'down', k, u };
}
function drawLift(cx, hx, hy, P, camX, camY) {
  const A = G.S.lift, c = heroCfg(), pal = personPal(G.cfg), on = LIFT.place + LIFT.fly;
  const a = anchor(XMAS.tree), sx = a[0] * TS - camX + TREE_STAR[0], sy = a[1] * TS - camY + TREE_STAR[1];
  if (P.u < on) blit(cx, personCheer(c, G.S.pack), hx - 1, hy - 2, pal);
  else blit(cx, person('down', 0, c, G.S.pack), hx, hy, pal);
  if (P.u < LIFT.place) blit(cx, ITEM.star, hx + 2, hy - 8, IPAL); // gwiazda w rękach Helenki
  else if (P.u < on) { // gwiazda leci łukiem na czubek choinki
    const k = ease((P.u - LIFT.place) / LIFT.fly);
    blit(cx, ITEM.star, Math.round(hx + 2 + (sx - hx - 2) * k), Math.round(hy - 8 + (sy - hy + 8) * k - Math.sin(k * Math.PI) * 6), IPAL);
  }
  else if (P.u < on + 0.25) sparkles(cx, sx + 4, sy + 3, A.t, 1 - (P.u - on) / 0.25, 9);
  if (P.k > 0.6) { // ręce taty trzymają Helenkę w pasie
    const T = NPC_LOOK[A.n.id].pal, X = A.n.x * TS - camX + 2, Y = A.n.y * TS - camY - 1, top = hy + 11, len = Y + 9 - tallOf(A.n.id) - top;
    if (len > 0) for (const ax of [X, X + 10]) { cx.fillStyle = T.o; cx.fillRect(ax, top + 2, 2, len - 2); cx.fillStyle = T.s; cx.fillRect(ax, top, 2, 2); }
  }
}

// CIEPŁE UBIERANIE przy drzwiach (S.dress, części: DRESS w config.js): Helenka przestępuje z nogi na nogę,
// po kolei pojawiają się czapka, szalik i rękawiczki, a na końcu Helenka podskakuje.
function drawDress(cx, hx, hy) {
  const S = G.S, A = S.dress, u = Math.min(1, A.t / A.dur), pal = personPal(G.cfg);
  const marks = [DRESS.cap, DRESS.scarf, DRESS.mitts];
  const c = { ...G.cfg, warm: marks.filter(p => u >= p).length };
  if (u < DRESS.hop) {
    const w = Math.floor(A.t * 8) % 4;
    blit(cx, person('down', w % 2, c, S.pack), hx, hy - (w % 2), pal);
    [[6, 1], [6, 9], [6, 11]].forEach(([a, b], i) => {
      const p = marks[i];
      if (u >= p && u < p + 0.1) sparkles(cx, hx + a, hy + b, A.t, 1 - (u - p) / 0.1, 7);
    });
    return;
  }
  const h = (u - DRESS.hop) / (1 - DRESS.hop), jump = Math.abs(Math.sin(h * Math.PI * 2)), up = Math.round(jump * 4);
  if (jump > 0.25) blit(cx, personCheer(c, S.pack), hx - 1, hy - 2 - up, pal);
  else blit(cx, person('down', 0, c, S.pack), hx, hy - up, pal);
}

// BITWA NA ŚNIEŻKI (S.throw, części: THROW w config.js): śnieżka leci łukiem od Helenki do postaci,
// plask!, a potem postać odrzuca śnieżkę i plask na Helence.
function drawThrow(cx, hx, hy, camX, camY) {
  const A = G.S.throw, u = Math.min(1, A.t / A.dur);
  const nx = A.n.x * TS - camX + 8, ny = A.n.y * TS - camY + 3 - tallOf(A.n.id), mx = hx + 6, my = hy + 4;
  const R = (c, a, b, w, h) => { cx.fillStyle = c; cx.fillRect(a, b, w, h); };
  const ball = (ax, ay, bx, by, k) => {
    const x = Math.round(ax + (bx - ax) * k), y = Math.round(ay + (by - ay) * k - Math.sin(k * Math.PI) * 10);
    R('#7f95ad', x - 1, y - 2, 3, 5); R('#7f95ad', x - 2, y - 1, 5, 3); // szary obrys: śnieżkę widać też na tle śniegu
    R('#ffffff', x - 1, y - 1, 3, 3); R('#cfdceb', x, y + 1, 2, 1);
  };
  const splat = (x, y, k) => {
    cx.globalAlpha = 1 - k;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = 2 + k * 6;
      const px = Math.round(x + Math.cos(a) * r), py = Math.round(y + Math.sin(a) * r);
      R('#9fb3c8', px + 1, py + 1, 2, 2); R('#ffffff', px, py, 2, 2);
    }
    R('#9fb3c8', x - 1, y - 1, 4, 4); R('#ffffff', x - 2, y - 2, 4, 4);
    cx.globalAlpha = 1;
  };
  if (u < THROW.hit) ball(mx, my, nx, ny, u / THROW.hit);
  else if (u < THROW.back) splat(nx, ny, (u - THROW.hit) / (THROW.back - THROW.hit));
  else if (u < THROW.home) ball(nx, ny, mx, my, (u - THROW.back) / (THROW.home - THROW.back));
  else splat(mx, my, (u - THROW.home) / (1 - THROW.home));
}

// STÓŁ WIGILIJNY (kafelki XMAS.table, 2×3): biały obrus z sianem pod spodem, czerwony bieżnik, świeca i opłatek,
// nakrycia przy krzesłach i dodatkowe nakrycie dla niespodziewanego gościa na końcu stołu.
// Od pierwszej gwiazdki w talerzach paruje barszcz z uszkami, a na bieżniku stoją pierogi; w czasie kolacji
// (S.supper) jedzenia ubywa, a Helenka siedzi na wolnym krześle (XMAS.seat). glow – wieczorem tylko świeca.
function drawTable(cx, camX, camY, glow) {
  const S = G.S, A = S.supper, w = S.q.wiktoria;
  if (S.map !== XMAS.home) return;
  const a = anchor(XMAS.table);
  if (!a) return;
  const R = (c, x, y, ww, h) => { cx.fillStyle = c; cx.fillRect(x, y, ww, h); };
  const X = a[0] * TS - camX, Y = a[1] * TS - camY, lit = w >= 4;
  if (glow) {
    if (!lit) return;
    cx.globalAlpha = 0.3; R('#ffd23f', X + 12, Y + 13, 8, 8); cx.globalAlpha = 1;
    return candle(cx, X + 15, Y + 15);
  }
  const u = A ? Math.min(1, A.t / A.dur) : w > 4 ? 1 : 0; // ile kolacji zjedzone
  const food = w === 4 ? 1 - u : 0;
  R('#0002', X + 2, Y + 46, 30, 3);
  R('#e3e3da', X + 1, Y + 1, 30, 46); R('#f7f7f2', X + 1, Y + 1, 30, 44);              // obrus
  R('#e8d27a', X + 4, Y + 46, 2, 2); R('#e8d27a', X + 26, Y + 46, 3, 1);               // sianko spod obrusa
  R('#c0303a', X + 13, Y + 9, 6, 34); R('#a3213c', X + 13, Y + 9, 1, 34); R('#a3213c', X + 18, Y + 9, 1, 34); // bieżnik
  const plate = (px, py, f, spoonLeft) => {
    R('#dfe3ea', px, py, 8, 7); R('#ffffff', px + 1, py + 1, 6, 5);
    if (f > 0) { R('#a3213c', px + 2, py + 2, 4, f > 0.5 ? 3 : 2); if (f > 0.3) R('#f3e1b8', px + 3, py + 3, 1, 1); }
    R('#c7ccd6', spoonLeft ? px - 2 : px + 9, py + 1, 1, 5);
  };
  for (let r = 0; r < 3; r++) { plate(X + 3, Y + 4 + r * 16, food, true); plate(X + 21, Y + 4 + r * 16, food, false); }
  plate(X + 12, Y + 1, 0, false);                                                       // dla niespodziewanego gościa
  if (w < 5) { R('#fffbe8', X + 14, Y + 10, 4, 3); R('#e8e0c0', X + 14, Y + 12, 4, 1); }  // opłatek
  R('#2f7a4a', X + 12, Y + 22, 8, 2); R('#e5484d', X + 13, Y + 22, 1, 1); R('#e5484d', X + 18, Y + 23, 1, 1); // stroik pod świecą
  R('#f2f0e6', X + 15, Y + 17, 2, 6); if (lit) candle(cx, X + 15, Y + 15);              // świeca
  const pierogi = Math.ceil(5 * food);                                                   // półmisek z pierogami
  if (w >= 4) {
    R('#ffffff', X + 12, Y + 30, 8, 8); R('#dfe3ea', X + 12, Y + 37, 8, 1);
    [[13, 31], [16, 31], [14, 34], [17, 34], [13, 36]].slice(0, pierogi).forEach(([px, py]) => { R('#f3e1b8', X + px, Y + py, 3, 2); R('#d9b980', X + px, Y + py + 1, 3, 1); });
  }
  if (food > 0.2) // para nad gorącym barszczem
    for (let i = 0; i < 6; i++) {
      const ph = (G.clock * 1.2 + i / 6) % 1, px = i < 3 ? X + 5 : X + 23;
      cx.globalAlpha = (1 - ph) * 0.8;
      R('#ffffff', px + Math.round(Math.sin(G.clock * 4 + i) * 2), Math.round(Y + 4 + (i % 3) * 16 - ph * 7), 1, 2);
    }
  cx.globalAlpha = 1;
  if (!A) return;
  // Helenka siedzi na swoim krześle i je barszcz łyżką; na koniec serduszko
  const hx = XMAS.seat[0] * TS - camX + 2, hy = XMAS.seat[1] * TS - camY + 1;
  blit(cx, personSit(G.cfg), hx, hy, personPal(G.cfg));
  const sy = Math.round(hy + 10 - Math.sin(((A.t * 1.5) % 1) * Math.PI) * 4);
  R('#c7ccd6', hx + 9, sy, 3, 2); R('#8a8f99', hx + 11, sy + 2, 4, 1);
  if (u > 0.8) blit(cx, HEART, hx + 3, Math.round(hy - 4 - (u - 0.8) * 40), LOVE);
}

// Padający śnieg na dworze u wujka Ernesta (płatki w miejscach ekranu, każdy spada swoim tempem).
function snowfall(cx, cv) {
  if (!XMAS.outdoor.includes(G.S.map)) return;
  const t = G.clock, W = cv.width + 8, H = cv.height + 8;
  cx.fillStyle = '#ffffff';
  for (let i = 0; i < 46; i++) {
    const y = (i * 37 + t * (10 + (i % 5) * 4)) % H - 4;
    const x = (((i * 53 + Math.sin(t * 0.9 + i) * 6 + t * 5) % W) + W) % W - 4;
    cx.globalAlpha = i % 3 ? 0.9 : 0.55;
    const s = i % 4 ? 1 : 2;
    cx.fillRect(Math.round(x), Math.round(y), s, s);
  }
  cx.globalAlpha = 1;
}

export function draw(cv, cx) {
  const S = G.S, m = map();
  const W = m[0].length * TS, H = m.length * TS;
  const fx = (S.moving ? S.x + (S.tx - S.x) * S.t : S.x) * TS;
  const fy = (S.moving ? S.y + (S.ty - S.y) * S.t : S.y) * TS;
  const camX = Math.round(Math.max(0, Math.min(W - VW * TS, fx + 8 - (VW * TS) / 2)));
  const camY = Math.round(Math.max(0, Math.min(H - VH * TS, fy + 8 - (VH * TS) / 2)));

  cx.fillStyle = '#000';
  cx.fillRect(0, 0, cv.width, cv.height);

  const x0 = Math.floor(camX / TS), y0 = Math.floor(camY / TS);
  for (let y = y0; y <= y0 + VH; y++)
    for (let x = x0; x <= x0 + VW; x++) {
      const c = tile(x, y);
      if (c !== '#') drawTile(cx, c, x, y, x * TS - camX, y * TS - camY);
    }

  // ruchome części zabawek na placu (siedziska, tarcza karuzeli, deska ważki)
  drawToys(cx, camX, camY);
  drawFort(cx, camX, camY); // domek z poduszek u babci
  drawTree(cx, camX, camY); // choinka u wujka Ernesta
  drawTable(cx, camX, camY); // stół wigilijny (z Helenką przy kolacji)
  drawCar(cx, camX, camY);  // Opelek

  // przedmioty (lekko podskakują)
  for (const it of S.items) {
    if (it.got || it.m !== S.map) continue;
    const b = Math.round(Math.sin(G.clock * 4 + it.x) * 1.5);
    cx.fillStyle = '#0003';
    cx.fillRect(it.x * TS - camX + 4, it.y * TS - camY + 13, 8, 2);
    blit(cx, ITEM[it.t], it.x * TS - camX + 4, it.y * TS - camY + 3 + b, IPAL);
  }

  // postacie
  for (const n of NPCS) {
    if (n.map !== S.map || npcHidden(n)) continue;
    const X = n.x * TS - camX, Y = n.y * TS - camY, b = Math.floor(G.clock * 2) % 2;
    const look = outdoorLook(NPC_LOOK[n.id]), hi = n.sit ? 0 : tallOf(n.id); // wysokim głowa wystaje wyżej
    if (n.sit) blit(cx, personSit(look.cfg), X + 2, Y + 1 + b, look.pal); // siedzi na krześle przy stole
    else {
      cx.fillStyle = '#0003';
      cx.fillRect(X + 3, Y + 14, 10, 2);
      if (look.cfg) blit(cx, person('down', 0, look.cfg), X + 2, Y - 1 + b, look.pal);
      else blit(cx, ANIM[n.id], X + 2, Y + 5 + b, look.pal);
    }
    if (n.id === 'dziewczynka') drawGirl(cx, X + 2, Y - 1 + b);
    const like = n.id in KIDS ? S.like[n.id] : 0;
    if (like) // sympatia dziecka: serduszka nad głową
      for (let i = 0; i < LIKE_MAX; i++) blit(cx, HEART, X - 1 + i * 6, Y - 6 - hi + b, i < like ? LOVE : NOLOVE);
    if (npcWaiting(n)) { // wykrzyknik, dopóki zadanie postaci nie jest skończone
      const up = (like ? 6 : 0) + hi;
      cx.fillStyle = '#ffd23f';
      cx.fillRect(X + 7, Y - 8 - up + b, 2, 5);
      cx.fillRect(X + 7, Y - 2 - up + b, 2, 2);
    }
  }

  // Gargamel, kiedy już chodzi za Helenką (w czasie jazdy siedzi w Opelku)
  const inCar = S.drive && !S.drive.alone;
  if (S.pet && !inCar) {
    const p = S.pet;
    const px = Math.round((p.moving ? p.x + (p.tx - p.x) * S.t : p.x) * TS) - camX;
    const py = Math.round((p.moving ? p.y + (p.ty - p.y) * S.t : p.y) * TS) - camY;
    const b = p.moving ? Math.floor(G.clock * 8) % 2 : 0;
    cx.fillStyle = '#0003';
    cx.fillRect(px + 3, py + 14, 10, 2);
    blit(cx, ANIM.dog, px + 2, py + 5 - b, NPC_LOOK.dog.pal);
  }

  // tata, kiedy wyszedł z sypialni albo odprowadza Helenkę do przedszkola
  if (S.dad && S.dad.map === S.map) drawDad(cx, camX, camY);
  if (S.escort && S.escort.map === S.map) drawEscort(cx, camX, camY);
  drawPicnic(cx, camX, camY); // lody na ręczniku nad morzem (rysuje też mamę, tatę i Helenkę)

  // bohaterka (na zabawce i na rękach ma swoje miejsce i nie przebiera nóżkami)
  const hug = hugPose(), wash = washPose(), lift = liftPose();
  const pose = ridePose() || hug || wash || lift;
  const hc = heroCfg(), hpal = personPal(G.cfg);
  const fr = !pose && S.moving ? Math.floor(S.step * 2) % 2 : 0;
  const dir = pose ? pose.dir : S.dir;
  const hx = Math.round(pose ? pose.px - camX : fx - camX + 2);
  const hy = Math.round(pose ? pose.py - camY : fy - camY - 1 - (fr ? 1 : 0));
  // Helenki nie widać, kiedy śpi w łóżeczku (rysuje ją kafelek łóżeczka w js/tiles.js),
  // jedzie Opelkiem, siedzi w domku z poduszek (rysuje ją domek) albo je lody na ręczniku (drawPicnic).
  // Przy wigilijnej kolacji siedzi przy stole (drawTable).
  const hidden = S.sleep || inCar || S.inFort || S.picnic || S.supper;
  if (hidden) { /* nie rysujemy */ }
  else if (!pose) {
    cx.fillStyle = '#0003';
    cx.fillRect(Math.round(fx - camX) + 3, Math.round(fy - camY) + 14, 10, 2);
  }
  if (hidden) { /* śpi, jedzie albo siedzi w domku */ }
  else if (S.wear) (S.wear.off ? drawHang : drawWear)(cx, hx, hy, camX, camY);
  else if (S.get) { // ręce w górze, dopóki gwiazdka nie odleci
    drawGetBack(cx, hx, hy);
    if (S.get.t / S.get.dur < 0.9) blit(cx, personCheer(hc, S.pack), hx - 1, hy - 2, hpal);
    else blit(cx, person('down', 0, hc, S.pack), hx, hy, hpal);
    drawGetFront(cx, hx, hy);
  }
  else if (S.dry) drawDry(cx, hx, hy);
  else if (S.brush) drawBrush(cx, hx, hy);
  else if (S.dress) drawDress(cx, hx, hy);
  else if (lift) drawLift(cx, hx, hy, lift, camX, camY);
  else if (S.throw && S.throw.t / S.throw.dur < 0.12) blit(cx, personCheer(hc, S.pack), hx - 1, hy - 2, hpal); // zamach!
  else blit(cx, person(dir, fr, hc, S.pack), hx, hy, hpal, dir === 'left');
  if (S.throw) drawThrow(cx, hx, hy, camX, camY);
  if (wash) drawWash(cx, hx, hy, wash.k, camX, camY);
  else if (S.wet && !S.dry) drips(cx, hx, hy);
  drawLunch(cx, camX, camY); // talerz i łyżka nad Helenką przy stole
  drawPaint(cx, camX, camY); // kartka z malinką na stoliku w przedszkolu

  if (hug && hug.k > 0.6) {
    const H = S.hug, pal = NPC_LOOK[H.n.id].pal;
    // ręce pani obejmują Helenkę
    cx.fillStyle = pal.o; cx.fillRect(hx - 2, hy + 11, 6, 2);
    cx.fillStyle = pal.s; cx.fillRect(hx + 4, hy + 11, 4, 2);
    // serduszka lecą do góry
    for (let i = 0; i < 3; i++) {
      const ph = (H.t * 0.9 + i / 3) % 1;
      cx.globalAlpha = 1 - ph;
      blit(cx, HEART, Math.round(H.n.x * TS + 6 + Math.sin((H.t + i) * 3) * 6) - camX,
        Math.round(H.n.y * TS - 12 - ph * 20) - camY, LOVE);
    }
    cx.globalAlpha = 1;
  }

  snowfall(cx, cv); // u wujka Ernesta na dworze pada śnieg

  // Noc po spojrzeniu przez teleskop; przy zasypianiu robi się całkiem ciemno.
  // Wigilijny wieczór u wujka: ciemno na dworze, w domu trochę jaśniej, a lampki i okna świecą.
  const eve = evening();
  if (S.night || eve) {
    const k = S.sleep ? Math.min(1, S.sleep.t / S.sleep.dur) : 0;
    const base = S.night || XMAS.outdoor.includes(S.map) ? 0.35 : 0.2;
    cx.fillStyle = 'rgba(16,12,48,' + (base + (1 - base) * k * k) + ')';
    cx.fillRect(0, 0, cv.width, cv.height);
    if (eve) {
      for (let y = y0; y <= y0 + VH; y++)
        for (let x = x0; x <= x0 + VW; x++) glowTile(cx, tile(x, y), x, y, x * TS - camX, y * TS - camY);
      drawTree(cx, camX, camY, true);
      drawTable(cx, camX, camY, true);
    }
  }

  if (G.flash > 0) {
    cx.fillStyle = 'rgba(10,6,25,' + Math.min(1, G.flash * 2.5) + ')';
    cx.fillRect(0, 0, cv.width, cv.height);
  }
}
