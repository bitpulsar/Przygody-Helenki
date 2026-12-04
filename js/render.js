// Rysowanie klatki: mapa, zabawki, przedmioty, postacie, bohaterka.
import { TS, VW, VH } from './config.js';
import { G, map, tile, npcHidden, npcWaiting } from './state.js';
import { NPCS, KIDS, LIKE_MAX } from './data/items.js';
import { drawTile } from './tiles.js';
import { drawToys, ridePose } from './rides.js';
import { blit, person, personCheer, personPal, ANIM, ITEM, IPAL, NPC_LOOK, HEART } from './sprites.js';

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
// Przed Helenką: gwiazdka (na początku błyska na biało) i migające iskierki.
function drawGetFront(cx, hx, hy) {
  const s = getStar(hx, hy), mx = s.x + 4, my = s.y + 3;
  const blink = s.t > 0.24 && s.t < 0.6 && Math.floor(s.t * 14) % 2;
  cx.globalAlpha = 1 - s.away;
  blit(cx, ITEM.star, s.x, s.y, blink ? WHITE_STAR : IPAL);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4 - s.t * 2;
    const r = 14 + 2 * Math.sin(s.t * 4 + i);
    const px = Math.round(mx + Math.cos(a) * r), py = Math.round(my + Math.sin(a) * r);
    const ph = (s.t * 2.5 + i * 0.37) % 1;
    cx.globalAlpha = s.k;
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
    const look = NPC_LOOK[n.id];
    cx.fillStyle = '#0003';
    cx.fillRect(X + 3, Y + 14, 10, 2);
    if (look.cfg) blit(cx, person('down', 0, look.cfg), X + 2, Y - 1 + b, look.pal);
    else blit(cx, ANIM[n.id], X + 2, Y + 5 + b, look.pal);
    const like = n.id in KIDS ? S.like[n.id] : 0;
    if (like) // sympatia dziecka: serduszka nad głową
      for (let i = 0; i < LIKE_MAX; i++) blit(cx, HEART, X - 1 + i * 6, Y - 6 + b, i < like ? LOVE : NOLOVE);
    if (npcWaiting(n)) { // wykrzyknik, dopóki zadanie postaci nie jest skończone
      const up = like ? 6 : 0;
      cx.fillStyle = '#ffd23f';
      cx.fillRect(X + 7, Y - 8 - up + b, 2, 5);
      cx.fillRect(X + 7, Y - 2 - up + b, 2, 2);
    }
  }

  // Gargamel, kiedy już chodzi za Helenką
  if (S.pet) {
    const p = S.pet;
    const px = Math.round((p.moving ? p.x + (p.tx - p.x) * S.t : p.x) * TS) - camX;
    const py = Math.round((p.moving ? p.y + (p.ty - p.y) * S.t : p.y) * TS) - camY;
    const b = p.moving ? Math.floor(G.clock * 8) % 2 : 0;
    cx.fillStyle = '#0003';
    cx.fillRect(px + 3, py + 14, 10, 2);
    blit(cx, ANIM.dog, px + 2, py + 5 - b, NPC_LOOK.dog.pal);
  }

  // bohaterka (na zabawce i na rękach ma swoje miejsce i nie przebiera nóżkami)
  const hug = hugPose();
  const pose = ridePose() || hug;
  const fr = !pose && S.moving ? Math.floor(S.step * 2) % 2 : 0;
  const dir = pose ? pose.dir : S.dir;
  const hx = Math.round(pose ? pose.px - camX : fx - camX + 2);
  const hy = Math.round(pose ? pose.py - camY : fy - camY - 1 - (fr ? 1 : 0));
  if (!pose) {
    cx.fillStyle = '#0003';
    cx.fillRect(Math.round(fx - camX) + 3, Math.round(fy - camY) + 14, 10, 2);
  }
  if (S.get) { // ręce w górze, dopóki gwiazdka nie odleci
    drawGetBack(cx, hx, hy);
    if (S.get.t / S.get.dur < 0.9) blit(cx, personCheer(G.cfg), hx - 1, hy - 2, personPal(G.cfg));
    else blit(cx, person('down', 0, G.cfg), hx, hy, personPal(G.cfg));
    drawGetFront(cx, hx, hy);
  }
  else blit(cx, person(dir, fr, G.cfg), hx, hy, personPal(G.cfg), dir === 'left');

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

  if (G.flash > 0) {
    cx.fillStyle = 'rgba(10,6,25,' + Math.min(1, G.flash * 2.5) + ')';
    cx.fillRect(0, 0, cv.width, cv.height);
  }
}
